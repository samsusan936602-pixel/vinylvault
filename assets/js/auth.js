/**
 * VinylVault Auth Module
 */

const Auth = {
  user: null,

  async init() {
    this.user = await API.getProfile();
    this.updateUI();
  },

  async login(email, password) {
    try {
      const res = await API.login(email, password);
      if (res.success) {
        this.user = res.user;
        this.updateUI();
        Toast.show('Welcome back, ' + (res.user.name || email) + '!', 'success');
        setTimeout(() => window.location.href = '/account.html', 1000);
      }
      return res;
    } catch (e) {
      Toast.show('Login failed. Please check your credentials.', 'error');
      return { success: false, error: e.message };
    }
  },

  async register(data) {
    try {
      const res = await API.register(data);
      if (res.success) {
        this.user = res.user;
        this.updateUI();
        Toast.show('Account created! Welcome to VinylVault.', 'success');
        setTimeout(() => window.location.href = '/account.html', 1000);
      }
      return res;
    } catch (e) {
      Toast.show('Registration failed. Please try again.', 'error');
      return { success: false, error: e.message };
    }
  },

  async logout() {
    await API.logout();
    this.user = null;
    this.updateUI();
    Toast.show('You have been logged out.', 'success');
    setTimeout(() => window.location.href = '/', 1000);
  },

  isLoggedIn() {
    return !!this.user;
  },

  updateUI() {
    const loginLink = document.getElementById('nav-login');
    const accountLink = document.getElementById('nav-account');
    if (this.user) {
      if (loginLink) loginLink.style.display = 'none';
      if (accountLink) {
        accountLink.style.display = 'flex';
        const nameEl = accountLink.querySelector('.account-name');
        if (nameEl) nameEl.textContent = this.user.name || 'Account';
      }
    } else {
      if (loginLink) loginLink.style.display = 'flex';
      if (accountLink) accountLink.style.display = 'none';
    }
  },

  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = '/login.html?redirect=' + encodeURIComponent(window.location.pathname);
      return false;
    }
    return true;
  },
};

window.Auth = Auth;