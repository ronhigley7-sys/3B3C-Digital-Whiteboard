/*
  3B/3C Digital Whiteboard authentication layer.
  Prototype/demo only. Synthetic data only until hospital approval.
*/
window.WhiteboardAuth = {
  profile: null,
  session: null,
  timeoutMinutes: Number((window.WHITEBOARD_SUPABASE || {}).sessionTimeoutMinutes || 15),
  lastActivity: Date.now(),
  timeoutTimer: null,
  activityBound: false,
  busy: false,

  get client(){ return window.WhiteboardSync && window.WhiteboardSync.client; },
  get role(){ return this.profile?.role || null; },
  get name(){ return this.profile?.display_name || this.session?.user?.email || 'Staff'; },
  isAuthenticated(){ return !!(this.session && this.profile); },
  canEdit(){ return ['editor','admin'].includes(this.role); },
  isAdmin(){ return this.role === 'admin'; },

  async init(){
    if (!window.WhiteboardSync || !WhiteboardSync.init()) {
      this.renderLogin('Supabase is not configured.');
      return false;
    }
    // persistSession=false means a refresh/closed tab requires a fresh sign-in.
    const { data } = await this.client.auth.getSession();
    this.session = data?.session || null;
    if (this.session) {
      const ok = await this.loadProfile();
      if (ok) { this.activate(); return true; }
      await this.client.auth.signOut();
      this.session = null;
    }
    this.renderLogin();
    return false;
  },

  async loadProfile(){
    if (!this.session) return false;
    const unitId = window.WHITEBOARD_SUPABASE.unitId;
    const { data, error } = await this.client
      .from('whiteboard_staff')
      .select('display_name, role, unit_id, active')
      .eq('user_id', this.session.user.id)
      .eq('unit_id', unitId)
      .eq('active', true)
      .maybeSingle();
    if (error || !data) return false;
    this.profile = data;
    return true;
  },

  async signIn(event){
    if (event) event.preventDefault();
    if (this.busy) return false;
    const email = document.getElementById('loginEmail')?.value?.trim();
    const password = document.getElementById('loginPassword')?.value || '';
    const msg = document.getElementById('loginMessage');
    if (!email || !password) { if(msg) msg.textContent='Enter your email and password.'; return false; }
    this.busy = true;
    if (msg) msg.textContent = 'Signing in…';
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    if (error || !data?.session) {
      this.busy = false;
      if (msg) msg.textContent = 'Sign-in failed. Check your email/password or account status.';
      return false;
    }
    this.session = data.session;
    const ok = await this.loadProfile();
    if (!ok) {
      await this.client.auth.signOut();
      this.session = null; this.profile = null; this.busy = false;
      if (msg) msg.textContent = 'This account is not authorized for the 3B/3C whiteboard.';
      return false;
    }
    await this.logEvent('login', { method:'password' });
    this.busy = false;
    this.activate();
    if (typeof window.whiteboardAuthenticated === 'function') window.whiteboardAuthenticated();
    return false;
  },

  activate(){
    this.lastActivity = Date.now();
    if (!this.activityBound) {
      const mark = () => { this.lastActivity = Date.now(); };
      ['pointerdown','keydown','touchstart','mousemove'].forEach(evt => window.addEventListener(evt, mark, { passive:true }));
      this.activityBound = true;
    }
    clearInterval(this.timeoutTimer);
    this.timeoutTimer = setInterval(() => {
      if (this.isAuthenticated() && Date.now() - this.lastActivity >= this.timeoutMinutes * 60000) {
        this.signOut('timeout');
      }
    }, 15000);
  },

  async logEvent(action, detail={}){
    if (!this.client || !this.session) return;
    try {
      await this.client.rpc('log_whiteboard_event', {
        p_unit_id: window.WHITEBOARD_SUPABASE.unitId,
        p_action: action,
        p_detail: detail
      });
    } catch(e) { console.warn('Audit event failed', e); }
  },

  async signOut(reason='manual'){
    if (this.busy && reason === 'manual') return;
    try { if (this.session) await this.logEvent(reason === 'timeout' ? 'session_timeout' : 'logout', { reason }); } catch(e) {}
    try { if (window.WhiteboardSync) WhiteboardSync.stop(); } catch(e) {}
    try { if (this.client) await this.client.auth.signOut(); } catch(e) {}
    this.session = null; this.profile = null;
    clearInterval(this.timeoutTimer);
    sessionStorage.removeItem('digitalWhiteboardState');
    if (typeof window.resetWhiteboardStateAfterLogout === 'function') window.resetWhiteboardStateAfterLogout();
    this.renderLogin(reason === 'timeout' ? `Session locked after ${this.timeoutMinutes} minutes of inactivity.` : 'Signed out.');
  },

  renderLogin(message=''){
    const app = document.getElementById('app');
    if (!app) return;
    app.innerHTML = `
      <div class="login-page">
        <div class="login-card">
          <div class="login-brand"><div class="logo-mark"></div><div><h1>3B/3C DIGITAL WHITEBOARD</h1><p>Secure prototype access</p></div></div>
          <div class="security-badge">STAFF SIGN-IN REQUIRED</div>
          <form onsubmit="return WhiteboardAuth.signIn(event)">
            <div class="field"><label>Email</label><input id="loginEmail" type="email" autocomplete="username" required></div>
            <div class="field"><label>Password</label><input id="loginPassword" type="password" autocomplete="current-password" required></div>
            <button class="btn btn-gold login-button" type="submit">SIGN IN</button>
          </form>
          <div id="loginMessage" class="login-message">${message || 'Use an authorized Supabase test staff account.'}</div>
          <div class="login-note"><b>Prototype / demo only.</b> Use synthetic information until hospital, Privacy, Security, and IT approval is obtained.</div>
        </div>
      </div>`;
  }
};
