import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDp-y0Fe_3i6gpNjHL6xPqOag0ZaT-QqPM",
  authDomain: "form-7d315.firebaseapp.com",
  projectId: "form-7d315",
  storageBucket: "form-7d315.appspot.com",
  messagingSenderId: "68890105701",
  appId: "1:68890105701:web:3169410108cede434b338c",
  databaseURL:
    "https://form-7d315-default-rtdb.asia-southeast1.firebasedatabase.app",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Handle Form Submit
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !email || !password) return;

  const encodedEmail = btoa(email);

  set(ref(db, "users/" + encodedEmail), {
    name: name,
    email: email,
    password: password,
  })
    .then(() => {
      document.getElementById("message").textContent = "Signup successful!";
      document.getElementById("message").style.color = "green";
      document.getElementById("signupForm").reset();
    })
    .catch((err) => {
      document.getElementById("message").textContent = "Error: " + err.message;
      document.getElementById("message").style.color = "red";
    });
});
