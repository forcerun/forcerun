"use strict";

const passwordInput = document.getElementById("passwordInput");
const toggleBtn = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

// Password
const SECRET_PASSCODE = "FA26CSA3572071";

// 1. Show / Hide Password Toggle
toggleBtn.addEventListener("click", function () {
   if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleBtn.textContent = "Hide";
   } else {
      passwordInput.type = "password";
      toggleBtn.textContent = "Show";
   }
});

// 2. Validate Password & Redirect
loginForm.addEventListener("submit", function (event) {
   event.preventDefault(); 

   const enteredValue = passwordInput.value.trim();

   if (enteredValue === SECRET_PASSCODE) {
      errorMessage.textContent = "";
      window.location.href = "vault.html"; // Redirect to Vault
   } else {
      errorMessage.textContent = "Access Denied: Incorrect passcode.";
      passwordInput.value = "";
      passwordInput.focus();
   }
});

// 1. Show / Hide Hint Toggle
const hintBtn = document.getElementById("hintBtn");
const hintText = document.getElementById("hintText");

hintBtn.addEventListener("click", function () {
   hintText.hidden = false;
   hintBtn.style.display = "none"; // Hides the "Need a hint?" button once revealed
});