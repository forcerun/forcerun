"use strict";

const launchBtn = document.getElementById("launchBtn");
const resetBtn = document.getElementById("resetBtn");
const rocket = document.getElementById("rocket");
const flame = document.getElementById("flame");
const altitudeDisplay = document.getElementById("altitudeDisplay");

let altitude = 0;
let bottomPosition = 15;
let launchInterval = null;

launchBtn.addEventListener("click", function () {
   
   if (launchInterval !== null) return;

   flame.classList.add("ignited");
   launchBtn.disabled = true;

   launchInterval = setInterval(function () {
      altitude += 12;
      bottomPosition += 4;

      altitudeDisplay.textContent = `Altitude: ${altitude} km`;
      rocket.style.bottom = `${bottomPosition}px`;

      // Stop once rocket clears the viewport
      if (bottomPosition > 260) {
         clearInterval(launchInterval);
         launchInterval = null;
         flame.classList.remove("ignited");
         altitudeDisplay.textContent = "Status: Orbit Achieved!";
      }
   }, 40);
});

resetBtn.addEventListener("click", function () {
   clearInterval(launchInterval);
   launchInterval = null;
   altitude = 0;
   bottomPosition = 15;

   flame.classList.remove("ignited");
   rocket.style.bottom = "15px";
   altitudeDisplay.textContent = "Altitude: 0 km";
   launchBtn.disabled = false;
});
