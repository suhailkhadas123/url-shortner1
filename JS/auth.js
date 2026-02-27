// ====== CONFIG ======
const COGNITO_DOMAIN = "https://us-east-auth.us-east-1.amazoncognito.com";
const CLIENT_ID = "244wd2wdx2lkwjxb2jbcv6d0d6";
const REDIRECT_URI = "https://main.xjnxjwnjwn.amplifyapp.com/";

// ====== PARSE TOKEN AFTER LOGIN ======
function parseToken() {
  const hash = window.location.hash;

  if (hash.includes("id_token")) {
    const params = new URLSearchParams(hash.substring(1));
    const token = params.get("id_token");

    if (token) {
      localStorage.setItem("id_token", token);
    }

    // Clean URL (remove token from address bar)
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

// ====== CHECK LOGIN STATUS ======
function isLoggedIn() {
  return localStorage.getItem("id_token") !== null;
}

// ====== LOGIN ======
function login() {
  window.location.href =
    `${COGNITO_DOMAIN}/login?response_type=token&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&scope=openid+email`;
}

// ====== LOGOUT ======
function logout() {
  localStorage.removeItem("id_token");

  window.location.href =
    `${COGNITO_DOMAIN}/logout?client_id=${CLIENT_ID}&logout_uri=${REDIRECT_URI}`;
}

// ====== TOGGLE BUTTONS ======
function updateAuthUI() {
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!loginBtn || !logoutBtn) return;

  if (isLoggedIn()) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}

// ====== INIT ======
document.addEventListener("DOMContentLoaded", () => {
  parseToken();

  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (loginBtn) loginBtn.onclick = login;
  if (logoutBtn) logoutBtn.onclick = logout;

  updateAuthUI();
});
