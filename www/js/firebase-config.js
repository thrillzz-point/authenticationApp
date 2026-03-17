console.log("Firebase before config:", typeof firebase);

const firebaseConfig = {
  apiKey: "AIzaSyB2vnC-P-XNCcxOKmboor7C-aXkddEnrmE",
  authDomain: "authapp-131ad.firebaseapp.com",
  projectId: "authapp-131ad",
  storageBucket: "authapp-131ad.firebasestorage.app",
  messagingSenderId: "173642038086",
  appId: "1:173642038086:web:cf8990050f020545814347"
};

// Initialize Firebase (COMPAT STYLE)
firebase.initializeApp(firebaseConfig);

// Initialize Auth
const auth = firebase.auth();

console.log("Firebase initialized:", firebase);