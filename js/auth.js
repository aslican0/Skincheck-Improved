// Account data is scoped by email; only explicit edits are synchronized.
const AUTH = {
  STORAGE_KEY: 'SKINCHECK_Users', SESSION_KEY: 'SKINCHECK_Session',
  OLD_STORAGE_KEY: 'skiniq_users', OLD_SESSION_KEY: 'skiniq_session',
  BACKUP_KEY: 'SKINCHECK_BackupUserInputs',
  _queue: Promise.resolve(),
  _read(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  _getUsers() { return this._read(this.STORAGE_KEY, this._read(this.OLD_STORAGE_KEY, {})); },
  _saveUsers(users) { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users)); },
  _getGuestProfile() { return this._read('SKINCHECK_GuestProfile'); },
  _getGuestRoutine() { return this._read('SKINCHECK_GuestRoutine'); },
  _getGuestRoutineSettings() { return this._read('SKINCHECK_GuestRoutineSettings'); },
  _clearGuest() {
    ['SKINCHECK_GuestProfile','SKINCHECK_GuestRoutine','SKINCHECK_GuestRoutineSettings',this.BACKUP_KEY + ':guest'].forEach(k => localStorage.removeItem(k));
    Object.keys(localStorage).filter(k => /^(routine_streak_guest_|am_done_|pm_done_)/.test(k)).forEach(k => localStorage.removeItem(k));
  },
  _nonempty(value) { return value && Object.keys(value).length ? value : null; },
  _settings(user) {
    return { frequency:user.routineFrequency, products:user.currentProducts || [],
      customRoutine:user.customRoutine || null, budgetPreference:user.budgetPreference || 'both',
      productStartDates:user.productStartDates || {}, lastQuizDate:user.lastQuizDate || null,
      routineChecks:user.routineChecks || {} };
  },
  _legacyRoutineChecks(email) {
    const prefix = 'routine_streak_' + email.toLowerCase().trim().replace(/[^a-z0-9]/g, '_') + '_';
    const checks = {};
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue;
      const match = key.slice(prefix.length).match(/^(am|pm)_done_(\d{4}-\d{2}-\d{2})$/);
      if (match) checks[match[2]+':'+match[1]] = localStorage.getItem(key) === 'true';
    }
    return checks;
  },
  _fromServer(raw) {
    const s = raw.routineSettings || {};
    return { name:raw.name, email:raw.email.toLowerCase().trim(), password:raw.password ?? this._getUsers()[raw.email.toLowerCase().trim()]?.password,
      skinProfile:this._nonempty(raw.skinProfile), routine:this._nonempty(raw.routine),
      routineFrequency:s.frequency || null, currentProducts:s.products || [], customRoutine:s.customRoutine || null,
      budgetPreference:s.budgetPreference || 'both', productStartDates:s.productStartDates || {},
      lastQuizDate:s.lastQuizDate || null, routineChecks:s.routineChecks || this._legacyRoutineChecks(raw.email),
      streak:raw.streak || 0, starSeries:raw.starSeries || null, revision:raw.revision ?? 0,
      _pending:false, _changeId:0 };
  },
  _acceptServer(raw) {
    const users = this._getUsers(), key = raw.email.toLowerCase().trim(), local = users[key];
    if (local?._pending && local.revision === raw.revision) return local;
    if (local?._pending) {
      // Retain the conflicting local edit for recovery; do not overwrite the server.
      localStorage.setItem(this.BACKUP_KEY + ':conflict:' + key + ':' + Date.now(), JSON.stringify(local));
      this._notify('syncConflict');
    }
    const user = this._fromServer(raw);
    if (!Object.hasOwn(raw.routineSettings || {}, 'routineChecks') && Object.keys(user.routineChecks).length) this._markDirty(user);
    users[key] = user;
    this._saveUsers(users);
    this._saveLocalBackup(user);
    return user;
  },
  _notify(key) {
    this.lastNotice = key;
    if (typeof window.showAppToast === 'function') window.showAppToast(I18N.t(key), 'info', 6000);
  },
  async _request(url, options = {}) {
    return fetch(url, {...options, signal:AbortSignal.timeout(10000)});
  },
  async init() {
    if (!localStorage.getItem(this.SESSION_KEY) && localStorage.getItem(this.OLD_SESSION_KEY)) {
      localStorage.setItem(this.SESSION_KEY, localStorage.getItem(this.OLD_SESSION_KEY));
      localStorage.removeItem(this.OLD_SESSION_KEY);
    }
    // Older versions left account-owned data in a shared guest backup.
    const users = this._getUsers(), guest = this._getGuestProfile();
    if (this.getCurrentUser() || (guest && Object.values(users).some(u => JSON.stringify(u.skinProfile) === JSON.stringify(guest)))) this._clearGuest();
    try {
      const res = await this._request('/api/users');
      if (res.ok) {
        const data = await res.json();
        for (const raw of Object.values(data.users || {})) this._acceptServer(raw);
        await this.syncWithBackend();
      }
    } catch { this._notify('syncOffline'); }
  },
  async register(email, password, name) {
    if (!email || !password || !name) return {ok:false,error:I18N.t('authFieldsRequired')};
    const key = email.toLowerCase().trim();
    const profile = this.isLoggedIn() ? null : this._getGuestProfile();
    const routine = this.isLoggedIn() ? null : this._getGuestRoutine();
    const settings = this.isLoggedIn() ? {} : (this._getGuestRoutineSettings() || {});
    try {
      const res = await this._request('/api/register', {method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({email:key,password,name,skinProfile:profile,routine,routineSettings:settings})});
      const data = await res.json();
      if (!res.ok || !data.success) return {ok:false,code:res.status===409 || res.status===400?'duplicate':'error',error:I18N.t(res.status===409 || res.status===400?'authAlreadyRegistered':'authRequestFailed')};
      const user = this._acceptServer(data.user);
      localStorage.setItem(this.SESSION_KEY,key);
      this._clearGuest();
      return {ok:true,user};
    } catch { return {ok:false,error:I18N.t('authServerUnavailable')}; }
  },
  async login(email,password) {
    if (!email || !password) return {ok:false,error:I18N.t('authFieldsRequired')};
    const key=email.toLowerCase().trim();
    await this._queue;
    try {
      const res=await this._request('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:key,password})});
      const data=await res.json();
      if (!res.ok || !data.success) return {ok:false,error:I18N.t(res.status===404?'userNotFoundEmail':res.status===401?'authWrongPassword':'authRequestFailed')};
      const user=this._acceptServer(data.user);
      localStorage.setItem(this.SESSION_KEY,key);
      this._clearGuest();
      await this.syncWithBackend();
      return {ok:true,user};
    } catch {
      const user=this._getUsers()[key];
      if (user && user.password===password) {
        localStorage.setItem(this.SESSION_KEY,key); this._clearGuest(); this._notify('syncOffline');
        return {ok:true,user,offline:true};
      }
      return {ok:false,error:I18N.t('authServerUnavailable')};
    }
  },
  async logout() {
    await this.syncWithBackend();
    localStorage.removeItem(this.SESSION_KEY); localStorage.removeItem(this.OLD_SESSION_KEY);
    this._clearGuest();
  },
  getCurrentUser() {
    const key=localStorage.getItem(this.SESSION_KEY);
    return key ? this._getUsers()[key] || null : null;
  },
  isLoggedIn() { return !!this.getCurrentUser(); },
  _markDirty(user) { user._pending=true; user._changeId=(user._changeId || 0)+1; },
  saveSkinProfile(profile) {
    if (!profile) return false;
    const key = localStorage.getItem(this.SESSION_KEY);
    if (!key) {
      localStorage.setItem('SKINCHECK_GuestProfile', JSON.stringify(profile));
      if (profile.frequency !== undefined || profile.products !== undefined || profile.customRoutine !== undefined) {
        const guestSettings = {
          frequency: profile.frequency || (profile.isBasic ? 'never' : 'regularly'),
          products: profile.products || [],
          budgetPreference: 'both',
          customRoutine: profile.customRoutine || null,
          lastQuizDate: Date.now()
        };
        localStorage.setItem('SKINCHECK_GuestRoutineSettings', JSON.stringify(guestSettings));
      }
      this._saveLocalBackup({ skinProfile: profile });
      this.syncWithBackend();
      return true;
    }
    const users = this._getUsers();
    if (!users[key]) return false;
    users[key].skinProfile = profile;
    users[key].lastQuizDate = Date.now();
    if (profile.frequency !== undefined) users[key].routineFrequency = profile.frequency;
    if (profile.products !== undefined) users[key].currentProducts = profile.products;
    if (profile.customRoutine !== undefined) users[key].customRoutine = profile.customRoutine;
    this._markDirty(users[key]);
    this._saveUsers(users);
    this._saveLocalBackup(users[key]);
    this.syncWithBackend();
    return true;
  },

  saveRoutine(routine) {
    if (!routine) return false;
    const key = localStorage.getItem(this.SESSION_KEY);
    if (!key) {
      localStorage.setItem('SKINCHECK_GuestRoutine', JSON.stringify(routine));
      this.syncWithBackend();
      return true;
    }
    const users = this._getUsers();
    if (!users[key]) return false;
    users[key].routine = routine;
    this._markDirty(users[key]);
    this._saveUsers(users);
    this._saveLocalBackup(users[key]);
    this.syncWithBackend();
    return true;
  },

  saveRoutineSettings(frequency, products, budgetPreference = 'both', customRoutine = null) {
    const key = localStorage.getItem(this.SESSION_KEY);
    if (!key) {
      const guestSettings = {
        frequency,
        products,
        budgetPreference,
        customRoutine,
        lastQuizDate: Date.now()
      };
      localStorage.setItem('SKINCHECK_GuestRoutineSettings', JSON.stringify(guestSettings));
      try {
        const guestP = JSON.parse(localStorage.getItem('SKINCHECK_GuestProfile') || 'null');
        if (guestP) {
          guestP.frequency = frequency;
          guestP.products = products;
          guestP.customRoutine = customRoutine;
          if (frequency === 'never') {
            guestP.isBasic = true;
            guestP.products = [];
            guestP.customRoutine = null;
            guestP.starSeries = null;
          } else {
            guestP.isBasic = false;
          }
          localStorage.setItem('SKINCHECK_GuestProfile', JSON.stringify(guestP));
        }
      } catch (e) {}
      this._saveLocalBackup({ routineSettings: guestSettings });
      this.syncWithBackend();
      return true;
    }
    const users = this._getUsers();
    if (!users[key]) return false;
    
    if (!users[key].productStartDates) users[key].productStartDates = {};
    const now = new Date().toISOString();
    (products || []).forEach(p => {
      if (!users[key].productStartDates[p]) {
        users[key].productStartDates[p] = now;
      }
    });

    users[key].routineFrequency = frequency;
    users[key].currentProducts = products;
    users[key].budgetPreference = budgetPreference;
    if (customRoutine !== undefined) users[key].customRoutine = customRoutine;
    if (users[key].skinProfile) {
      users[key].skinProfile.frequency = frequency;
      users[key].skinProfile.products = products;
      users[key].skinProfile.customRoutine = customRoutine;
      if (frequency === 'never') {
        users[key].skinProfile.isBasic = true;
        users[key].skinProfile.products = [];
        users[key].skinProfile.customRoutine = null;
        users[key].skinProfile.starSeries = null;
      } else {
        users[key].skinProfile.isBasic = false;
      }
    }
    this._markDirty(users[key]);
    this._saveUsers(users);
    this._saveLocalBackup(users[key]);
    this.syncWithBackend();
    return true;
  },


  getRoutineSettings() {
    const u=this.getCurrentUser();
    return u ? this._settings(u) : this._getGuestRoutineSettings();
  },
  getSkinProfile() {
    const u=this.getCurrentUser();
    return u ? this._nonempty(u.skinProfile) : this._getGuestProfile();
  },
  getRoutine() {
    const u=this.getCurrentUser();
    return u ? this._nonempty(u.routine) : this._getGuestRoutine();
  },
  hasUser(email) { return !!this._getUsers()[(email || '').trim().toLowerCase()]; },
  async resetPassword(email,newPassword) {
    const key=(email || '').trim().toLowerCase(), users=this._getUsers(), user=users[key];
    if (!newPassword) return {ok:false,error:I18N.t('authFieldsRequired')};
    if (!user) return {ok:false,error:I18N.t('userNotFoundEmail')};
    user.password=newPassword; this._markDirty(user); this._saveUsers(users);
    const ok=await this._enqueue(key);
    return ok ? {ok:true} : {ok:false,error:I18N.t('authRequestFailed')};
  },
  _saveLocalBackup(data) {
    const owner=data.email || this.getCurrentUser()?.email || 'guest';
    const key=this.BACKUP_KEY+':'+owner;
    localStorage.setItem(key,JSON.stringify({...this._read(key,{}),...data,lastBackupAt:Date.now()}));
  },
  _getLocalBackup() {
    return this._read(this.BACKUP_KEY+':'+(this.getCurrentUser()?.email || 'guest'));
  },
  updateCurrentStreak(streak) {
    const u=this.getCurrentUser();
    if (!u || u.streak===streak) return;
    const users=this._getUsers(); users[u.email].streak=streak;
    this._markDirty(users[u.email]); this._saveUsers(users); this.syncWithBackend();
  },
  getRoutineCheck(type,date) {
    const u=this.getCurrentUser();
    if (!u) return null;
    const key=date+':'+type;
    if (Object.hasOwn(u.routineChecks || {},key)) return !!u.routineChecks[key];
    return false;
  },
  saveRoutineCheck(type,date,done) {
    const u=this.getCurrentUser(); if (!u) return;
    const users=this._getUsers(), user=users[u.email];
    user.routineChecks={...user.routineChecks,[date+':'+type]:done};
    this._markDirty(user); this._saveUsers(users); this.syncWithBackend();
  },
  syncWithBackend() {
    const user=this.getCurrentUser();
    return user ? this._enqueue(user.email) : Promise.resolve(true);
  },
  _enqueue(key) {
    this._queue=this._queue.catch(()=>false).then(()=>this._syncUser(key));
    return this._queue;
  },
  async _syncUser(key) {
    const snapshot=this._getUsers()[key];
    if (!snapshot?._pending) return true;
    const payload={user:{name:snapshot.name,email:key,password:snapshot.password,isLoggedIn:true,streak:snapshot.streak || 0},
      skinProfile:snapshot.skinProfile || {},routine:snapshot.routine || {},routineSettings:this._settings(snapshot),
      streak:snapshot.streak || 0,starSeries:snapshot.starSeries,baseRevision:snapshot.revision};
    try {
      const res=await this._request('/api/save-user-inputs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true});
      const data=await res.json();
      if (res.status===409) {
        await this.fetchUserFromServer(key);
        document.dispatchEvent(new CustomEvent('accountDataUpdated',{detail:{email:key}}));
        return false;
      }
      if (!res.ok || !data.success) { this._notify('syncOffline'); return false; }
      const users=this._getUsers(), current=users[key];
      if (current) {
        current.revision=data.revision;
        if (current._changeId===snapshot._changeId) current._pending=false;
        this._saveUsers(users); this._saveLocalBackup(current);
      }
      return true;
    } catch { this._notify('syncOffline'); return false; }
  },
  async fetchUserFromServer(email) {
    try {
      const res=await this._request('/api/user-data?email='+encodeURIComponent(email));
      const data=await res.json();
      if (res.ok && data.success) return this._acceptServer(data.user);
    } catch { this._notify('syncOffline'); }
    return null;
  }
};
window.addEventListener('online',async()=>{
  await AUTH.init();
  document.dispatchEvent(new CustomEvent('accountDataUpdated',{detail:{email:AUTH.getCurrentUser()?.email}}));
});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden') AUTH.syncWithBackend();});
