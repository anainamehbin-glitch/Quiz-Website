// 🔐 LOGIN FUNCTION
function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      window.location.href = "quiz.html";
    })
    .catch((error) => {
      alert("Login failed: " + error.message);
    });
}

// ✅ AUTH GUARD FOR QUIZ PAGE
function checkAuth() {
  firebase.auth().onAuthStateChanged((user) => {
    if (!user) {
      alert("Please log in to access this page.");
      window.location.href = "login.html";
    }
  });
}

// 🚪 LOGOUT FUNCTION
function logout() {
  firebase.auth().signOut().then(() => {
    localStorage.setItem("isLoggedIn", "false");
    window.location.href = "login.html";
  });
}
