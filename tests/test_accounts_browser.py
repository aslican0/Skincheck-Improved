"""Browser regressions against an isolated database, Excel file and browser profile.

Run with a Python that has Playwright installed; --server-python may select
the project's virtual environment. No real account data is used.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import socket
import subprocess
import tempfile
import time
import urllib.request

from playwright.sync_api import sync_playwright

PROJECT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--server-python', default=os.sys.executable)
    args = parser.parse_args()
    originals = {p: hashlib.sha256(p.read_bytes()).hexdigest()
                 for p in [PROJECT / 'database.db', PROJECT / 'kullanici_girisleri.xlsx'] if p.exists()}
    with tempfile.TemporaryDirectory(prefix='skincheck-regression-') as tmp:
        tmp = Path(tmp)
        with socket.socket() as sock:
            sock.bind(('127.0.0.1', 0))
            port = sock.getsockname()[1]
        env = dict(os.environ, SKINCHECK_DB_PATH=str(tmp / 'test.db'),
                   SKINCHECK_EXCEL_PATH=str(tmp / 'test.xlsx'), PYTHONIOENCODING='utf-8')
        code = f"import server; server.init_db(); server.app.run(host='127.0.0.1',port={port},debug=False)"
        log = (tmp / 'server.log').open('w', encoding='utf-8')
        server = subprocess.Popen([args.server_python, '-c', code], cwd=PROJECT, env=env, stdout=log, stderr=log)
        url = f'http://127.0.0.1:{port}'
        try:
            for _ in range(100):
                try:
                    urllib.request.urlopen(url, timeout=1).close()
                    break
                except Exception:
                    if server.poll() is not None:
                        raise RuntimeError((tmp / 'server.log').read_text(encoding='utf-8'))
                    time.sleep(.2)
            with sync_playwright() as pw:
                errors = []
                def launch():
                    context = pw.chromium.launch_persistent_context(str(tmp / 'browser'), headless=True, locale='tr-TR')
                    page = context.pages[0]
                    page.on('pageerror', lambda err: errors.append(str(err)))
                    page.goto(url, wait_until='networkidle')
                    page.wait_for_function('typeof AUTH !== "undefined" && document.querySelector("#authTrigger").title')
                    return context, page

                def flush(page):
                    assert page.evaluate('async()=>await AUTH.syncWithBackend()')

                def register(page, email, name):
                    page.locator('#authTrigger').click()
                    page.locator('[data-auth="register"]').click()
                    page.locator('#registerName').fill(name)
                    page.locator('#registerEmail').fill(email)
                    page.locator('#registerPassword').fill('Test-only-47!')
                    page.locator('#registerForm button[type="submit"]').click()
                    page.wait_for_function('(email)=>AUTH.getCurrentUser()?.email===email', arg=email)
                    page.wait_for_function('!document.querySelector("#authModal").classList.contains("visible")')

                c, page = launch()
                assert page.evaluate("async()=> (await DATABASE.searchProducts('ANYONG')).products.length") > 0
                page.evaluate("""()=>{
                    AUTH.saveSkinProfile({primaryType:'dry',concerns:[],frequency:'never',isBasic:true,products:[]});
                    AUTH.saveRoutine(ROUTINE.generate(AUTH.getSkinProfile()));
                }""")
                register(page, 'a@example.test', 'Test A')
                assert page.evaluate('AUTH.getSkinProfile().primaryType') == 'dry'
                assert not page.evaluate('localStorage.getItem("SKINCHECK_GuestProfile")')
                page.locator('button[onclick="window.setRoutineTab(\'summary\')"]').click()
                revision = page.evaluate('AUTH.getCurrentUser().revision')
                for lang in ['en', 'de', 'fr', 'es', 'ru', 'ar', 'ja', 'ko', 'zh', 'tr']:
                    page.locator('#langToggle').click()
                    page.locator(f'[data-lang="{lang}"]').click()
                    assert page.locator('html').get_attribute('lang') == lang
                    assert page.locator('.purpose-block').count() > 0, (lang, errors)
                    assert page.evaluate('AUTH.getCurrentUser().revision') == revision
                    assert page.evaluate("I18N.t('stepWarningOrTip')") != 'stepWarningOrTip'
                    assert page.evaluate("(lang)=>ENCYCLOPEDIA.ingredients.every(i=>['desc','howToUse','frequency','timeToEffect','goodFor','whoShouldNotUse','dontCombine','bestWith'].every(f=>!i[f]?.en || i[f][lang]))", lang)
                # Keep an unsubmitted routine draft intact when its language changes.
                page.locator('button[onclick="renderRoutineQuestionnaire()"]').click()
                page.locator('#routineSetupModal [data-val="regularly"]').click()
                page.locator('#customProdInput').fill('Unsaved draft product')
                page.evaluate("document.querySelector('[data-lang=\"de\"]').click()")
                assert page.locator('#customProdInput').input_value() == 'Unsaved draft product'
                page.evaluate("document.querySelector('#routineSetupModal').classList.remove('visible')")
                print('PASS: guest transfer once, ten languages, rendering never saves', flush=True)
                page.evaluate("window.toggleRoutineDone('am'); window.toggleRoutineDone('pm')")
                flush(page)
                date = page.evaluate("(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()")
                assert page.evaluate('(d)=>AUTH.getRoutineCheck("am",d)', date)
                c.close()
                server.terminate()
                server.wait(timeout=15)
                server = subprocess.Popen([args.server_python, '-c', code], cwd=PROJECT, env=env, stdout=log, stderr=log)
                for _ in range(100):
                    try:
                        urllib.request.urlopen(url, timeout=1).close()
                        break
                    except Exception:
                        time.sleep(.2)
                c, page = launch()
                assert page.evaluate('AUTH.getCurrentUser().email') == 'a@example.test'
                assert page.locator('#authTrigger').get_attribute('title') == 'Test A'
                assert page.evaluate('AUTH.getSkinProfile().primaryType') == 'dry'
                assert page.evaluate('(d)=>AUTH.getRoutineCheck("pm",d)', date)
                print('PASS: browser restart restores login, profile and completion history', flush=True)
                page.locator('#authTrigger').click()
                page.locator('#logoutBtn').click()
                page.wait_for_function('!AUTH.isLoggedIn()')
                page.locator('#langToggle').click()
                page.locator('[data-lang="en"]').click()
                register(page, 'b@example.test', 'Test B')
                assert 'Account created. Welcome, Test B!' in page.locator('#appToastContainer').inner_text()
                assert page.evaluate('AUTH.getSkinProfile()') is None
                assert page.evaluate('AUTH.getRoutine()') is None
                assert not page.evaluate('(d)=>AUTH.getRoutineCheck("am",d)', date)
                page.evaluate("AUTH.saveSkinProfile({primaryType:'oily',concerns:[],frequency:'never',isBasic:true,products:[]})")
                flush(page)
                print('PASS: second account has no inherited profile, routine or checks', flush=True)
                c.close()
                # A fresh browser can restore A; updates on another client cannot be overwritten.
                browser = pw.chromium.launch(headless=True)
                ctx = browser.new_context()
                page = ctx.new_page()
                page.goto(url, wait_until='networkidle')
                assert page.evaluate("async()=> (await AUTH.login('a@example.test','Test-only-47!')).ok")
                assert page.evaluate('(d)=>AUTH.getRoutineCheck("am",d)', date)
                user = page.request.get(url+'/api/user-data?email=a@example.test').json()['user']
                payload = {'user': {'name':'Test A','email':'a@example.test','password':'Test-only-47!'},
                           'skinProfile':dict(user['skinProfile'],primaryType='sensitive'), 'routine':user['routine'],
                           'routineSettings':user['routineSettings'], 'baseRevision':user['revision']}
                assert page.request.post(url+'/api/save-user-inputs',data=payload).status == 200
                assert page.request.post(url+'/api/save-user-inputs',data=payload).status == 409
                assert page.evaluate("async()=> (await AUTH.login('a@example.test','Test-only-47!')).ok")
                assert page.evaluate('AUTH.getSkinProfile().primaryType') == 'sensitive'
                # Simulate an edit made from an obsolete tab. Keep a recoverable local copy.
                page.request.post(url+'/api/save-user-inputs', data={**payload,'baseRevision':user['revision']+1})
                page.evaluate("AUTH.saveSkinProfile({...AUTH.getSkinProfile(),primaryType:'normal'})")
                page.evaluate('async()=>await AUTH._queue')
                assert page.evaluate('AUTH.getSkinProfile().primaryType') == 'sensitive'
                assert page.evaluate("Object.keys(localStorage).some(k=>k.startsWith('SKINCHECK_BackupUserInputs:conflict:a@example.test:'))")
                print('PASS: fresh browser restore, newer server data, revision conflicts and conflict backup', flush=True)
                # Queue several real edits, retaining every field in the final snapshot.
                page.evaluate("""()=>{
                  AUTH.saveSkinProfile({...AUTH.getSkinProfile(),primaryType:'combination'});
                  AUTH.saveRoutineSettings('regularly',['Test Moisturizer'],'both',{days:{Monday:{am:[{name:'Test Moisturizer',category:'moisturizer'}],pm:[]}}});
                  AUTH.saveRoutine(ROUTINE.generate(AUTH.getSkinProfile()));
                }""")
                flush(page)
                saved=page.request.get(url+'/api/user-data?email=a@example.test').json()['user']
                assert saved['skinProfile']['primaryType']=='combination'
                assert saved['routineSettings']['products']==['Test Moisturizer']
                page.route('**/api/save-user-inputs',lambda route:route.abort())
                page.evaluate("AUTH.saveSkinProfile({...AUTH.getSkinProfile(),primaryType:'dry'})")
                page.evaluate('async()=>await AUTH._queue')
                assert page.evaluate('AUTH.getCurrentUser()._pending')
                page.unroute('**/api/save-user-inputs')
                page.evaluate('async()=>await AUTH.init()')
                assert not page.evaluate('AUTH.getCurrentUser()._pending')
                assert page.request.get(url+'/api/user-data?email=a@example.test').json()['user']['skinProfile']['primaryType']=='dry'
                print('PASS: rapid saves and offline edit recovery', flush=True)
                coverage = page.evaluate("""()=>{
                  const keys=[...new Set(Object.values(I18N.translations).flatMap(Object.keys))];
                  return Object.keys(I18N.supportedLanguages).flatMap(l=>keys.filter(k=>!I18N.translations[l][k]).map(k=>l+':'+k));
                }""")
                assert coverage == [], coverage
                assert not errors, errors
                ctx.close()
                browser.close()
                print('PASS: all language dictionary keys present; no uncaught browser errors', flush=True)
        finally:
            server.terminate()
            server.wait(timeout=15)
            log.close()
            for path, digest in originals.items():
                assert hashlib.sha256(path.read_bytes()).hexdigest() == digest, f'Production data changed: {path.name}'
    print('PASS: original database and Excel file unchanged', flush=True)


if __name__ == '__main__':
    main()
