/* =========================================
   Everform - External JavaScript
   Handles Form Validation & Workout Generator
   ========================================= */
   console.log("EVERFORM SCRIPT LOADED");

   document.addEventListener("DOMContentLoaded", function () {
       initRegistrationForm();
       initWorkoutGenerator();
       initAboutPageInteractivity();
   });
   
   /* -------- 1. Registration Form Validation -------- */
   function initRegistrationForm() {
       const form = document.getElementById("registrationForm");
       if (!form) return;
   
       const messageBox = document.getElementById("formMessage");
   
       form.addEventListener("submit", function (event) {
           event.preventDefault();
   
           const fullName = document.getElementById("fullName").value.trim();
           const email = document.getElementById("email").value.trim();
           const phone = document.getElementById("phone").value.trim();
           const ageVal = document.getElementById("age").value.trim();
           const age = Number(ageVal);
           const membershipType = document.getElementById("membershipType").value;
           const startDate = document.getElementById("startDate").value;
           const workoutTime = form.querySelector('input[name="workoutTime"]:checked');
           const goals = document.getElementById("goals").value.trim();
           const terms = document.getElementById("terms").checked;
   
           const errors = [];
   
           if (fullName.length < 2) {
               errors.push("Please enter your full name (at least 2 characters).");
           }
           if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
               errors.push("Please enter a valid email address.");
           }
           if (phone.replace(/\D/g, "").length < 10) {
               errors.push("Please enter a valid 10-digit phone number.");
           }
           if (!ageVal || Number.isNaN(age) || age < 16 || age > 100) {
               errors.push("Age must be a number between 16 and 100.");
           }
           if (!membershipType) {
               errors.push("Please select a membership type.");
           }
           if (!startDate) {
               errors.push("Please choose a preferred start date.");
           }
           if (!workoutTime) {
               errors.push("Please select a preferred workout time.");
           }
           if (goals.length < 10) {
               errors.push("Please describe your fitness goals (at least 10 characters).");
           }
           if (!terms) {
               errors.push("You must agree to the Terms and Privacy Policy.");
           }
   
           if (errors.length > 0) {
               messageBox.className = "form-message error";
               messageBox.innerHTML = "<strong>Please fix the following:</strong><ul>" +
                   errors.map(function (err) { return "<li>" + err + "</li>"; }).join("") +
                   "</ul>";
           } else {
               messageBox.className = "form-message success";
               messageBox.innerHTML = "<strong>Welcome to Everform, " + fullName + "!</strong> Your " +
                   membershipType.charAt(0).toUpperCase() + membershipType.slice(1) +
                   " membership request has been received.";
               form.reset();
           }
       });
   }
   
   /* -------- 2. Interactive Workout Generator -------- */
   function initWorkoutGenerator() {
       const generateBtn = document.getElementById("generateBtn");
       if (!generateBtn) return;
   
       const focusSelect = document.getElementById("workoutFocus");
       const levelSelect = document.getElementById("workoutLevel");
       const durationSlider = document.getElementById("workoutDuration");
       const durationValue = document.getElementById("durationValue");
       const resultBox = document.getElementById("workoutResult");
   
       if (!focusSelect || !levelSelect || !durationSlider || !durationValue || !resultBox) return;
   
       const workoutsByFocus = {
           strength: [
               "Goblet Squats",
               "Incline Push-Ups",
               "Romanian Deadlifts",
               "Single-Arm Dumbbell Rows",
               "Glute Bridges",
               "Dead Bugs"
           ],
           cardio: [
               "Low-Impact Step Jacks",
               "Incline Treadmill Intervals",
               "Mountain Climbers",
               "Kettlebell Swings",
               "Skater Hops",
               "Plank Shoulder Taps"
           ],
           mobility: [
               "Cat-Cow Flow",
               "World's Greatest Stretch",
               "90/90 Hip Switches",
               "Thoracic Openers",
               "Child's Pose Reach",
               "Couch Stretch"
           ]
       };
   
       const prescriptionsByLevel = {
           beginner: "3 rounds · 30s work / 30s rest",
           intermediate: "4 rounds · 40s work / 20s rest",
           advanced: "5 rounds · 45s work / 15s rest"
       };
   
       function updateDurationLabel() {
           durationValue.textContent = durationSlider.value;
       }
   
       function generateWorkout() {
           const focus = focusSelect.value;
           const level = levelSelect.value;
           const duration = Number(durationSlider.value);
           const pool = (workoutsByFocus[focus] || workoutsByFocus.strength).slice();
           const count = duration <= 20 ? 3 : duration <= 40 ? 4 : 5;
           const picked = [];
   
           for (let i = 0; i < count && pool.length > 0; i++) {
               const idx = Math.floor(Math.random() * pool.length);
               picked.push(pool.splice(idx, 1)[0]);
           }
   
           const focusLabel = focusSelect.options[focusSelect.selectedIndex].text;
           const levelLabel = levelSelect.options[levelSelect.selectedIndex].text;
           const prescription = prescriptionsByLevel[level] || prescriptionsByLevel.beginner;
   
           resultBox.className = "workout-result active-workout";
           resultBox.innerHTML =
               "<h3>" + focusLabel + " (" + levelLabel + " · " + duration + " min)</h3>" +
               "<p><strong>Format:</strong> " + prescription + "</p>" +
               "<ol>" + picked.map(function (move) { return "<li>" + move + "</li>"; }).join("") + "</ol>";
       }
   
       durationSlider.addEventListener("input", updateDurationLabel);
       generateBtn.addEventListener("click", generateWorkout);
   
       updateDurationLabel();
   }
   
   /* -------- 3. About Page Interactivity -------- */
   function initAboutPageInteractivity() {
       // 1. Highlight today's row in Weekly Hours of Operation
       const day = new Date().getDay(); // 0 = Sun, 1-4 = Mon-Thu, 5 = Fri, 6 = Sat
       const rows = document.querySelectorAll(".hours-table tbody tr, .data-table tbody tr");
       rows.forEach((row) => {
           const label = row.cells[0]?.textContent.toLowerCase() || "";
           const isToday =
               (day >= 1 && day <= 4 && label.includes("monday")) ||
               (day === 5 && label.includes("friday")) ||
               (day === 6 && label.includes("saturday")) ||
               (day === 0 && label.includes("sunday"));
           row.classList.toggle("is-today", isToday);
       });
   
       // 2. Toggle glossary definitions via keyboard-accessible buttons
       document.querySelectorAll("[data-glossary-toggle]").forEach((btn) => {
           btn.addEventListener("click", () => {
               const expanded = btn.getAttribute("aria-expanded") === "true";
               btn.setAttribute("aria-expanded", String(!expanded));
               const panel = document.getElementById(btn.getAttribute("aria-controls"));
               if (panel) panel.hidden = expanded;
           });
       });
   }