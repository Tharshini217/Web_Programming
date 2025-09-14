import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

// ✅ Firebase Config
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

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// ✅ On Form Submit
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const encodedEmail = btoa(email);
  const msg = document.getElementById("message");

  const userRef = ref(db, "users/" + encodedEmail);

  get(userRef)
    .then((snapshot) => {
      if (snapshot.exists()) {
        const user = snapshot.val();
        if (user.password === password) {
          msg.style.color = "green";
          msg.textContent = "Login successful!";
          setTimeout(() => {
            window.location.href = "home.html"; // redirect
          }, 1000);
        } else {
          msg.textContent = "Incorrect password.";
        }
      } else {
        msg.textContent = "User not found.";
      }
    })
    .catch((err) => {
      msg.textContent = "Error: " + err.message;
    });
});
