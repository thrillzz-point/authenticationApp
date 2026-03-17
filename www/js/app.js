function registerUser() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "home.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}

function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      window.location.href = "home.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}

function logoutUser() {
  firebase.auth().signOut().then(() => {
    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var tabButtons = document.querySelectorAll(".tab-button");
  var tabPanels = document.querySelectorAll(".tab-panel");

  if (!tabButtons.length || !tabPanels.length) {
    return;
  }

  function activateTab(tabName) {
    tabButtons.forEach(function (button) {
      button.classList.toggle("active", button.dataset.tab === tabName);
    });

    tabPanels.forEach(function (panel) {
      panel.classList.toggle("active", panel.dataset.panel === tabName);
    });
  }

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activateTab(button.dataset.tab);
    });
  });

  document.querySelectorAll(".link[data-tab]").forEach(function (link) {
    link.addEventListener("click", function () {
      activateTab(link.dataset.tab);
    });
  });
});