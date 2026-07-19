/* ==========================================
   Dashboard.js
   Land Acquisition Management System V2
========================================== */

let files = JSON.parse(localStorage.getItem("files")) || [];

// Totals
let totalFiles = files.length;
let totalOwners = new Set();

let totalLandCompensation = 0;
let totalTreeCompensation = 0;
let totalFruitCompensation = 0;
let totalConstructionCompensation = 0;

let totalCompensation = 0;
let totalPaid = 0;
let totalBalance = 0;
let pendingFiles = 0;

// Calculate Totals

files.forEach(file => {

    totalOwners.add(file.ownerName);

    totalLandCompensation += Number(file.landCompensation || 0);

    totalTreeCompensation += Number(file.treeCompensation || 0);

    totalFruitCompensation += Number(file.fruitCompensation || 0);

    totalConstructionCompensation += Number(file.constructionCompensation || 0);

    totalCompensation += Number(file.totalCompensation || 0);

    totalPaid += Number(file.paidAmount || 0);

    totalBalance += Number(file.balanceAmount || 0);
    
    if (Number(file.balanceAmount || 0) > 0) {
    pendingFiles++;
}

});
document.querySelector("#pendingFiles h2").innerText = pendingFiles;

/* ===============================
   Update Dashboard Cards
================================= */

document.querySelector("#totalFiles h2").innerText = totalFiles;

document.querySelector("#totalOwners h2").innerText = totalOwners.size;

document.querySelector("#totalLandCompensation h2").innerText =
"₹ " + totalLandCompensation.toLocaleString();

document.querySelector("#totalTreeCompensation h2").innerText =
"₹ " + totalTreeCompensation.toLocaleString();

document.querySelector("#totalFruitCompensation h2").innerText =
"₹ " + totalFruitCompensation.toLocaleString();

document.querySelector("#totalConstructionCompensation h2").innerText =
"₹ " + totalConstructionCompensation.toLocaleString();

document.querySelector("#totalCompensation h2").innerText =
"₹ " + totalCompensation.toLocaleString();

document.querySelector("#totalPaid h2").innerText =
"₹ " + totalPaid.toLocaleString();

document.querySelector("#totalBalance h2").innerText =
"₹ " + totalBalance.toLocaleString();

/* ==========================================
   Dashboard Extra Features
========================================== */

// Current Date
const today = new Date();

const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

const currentDate = today.toLocaleDateString("en-IN", dateOptions);

const dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.innerText = currentDate;
}

// Welcome Message
const welcomeElement = document.getElementById("welcomeMessage");

if (welcomeElement) {
    welcomeElement.innerText = "Welcome to Land Acquisition Management System";
}

// Empty Database Check
if (files.length === 0) {

    alert("No land acquisition files found.\n\nPlease add your first file.");

}

// Console Message
console.log("Dashboard Loaded Successfully");
console.log("Total Files :", totalFiles);
console.log("Total Owners :", totalOwners.size);
console.log("Total Compensation :", totalCompensation);
/* ==========================================
   Live Clock
========================================== */

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    const clockElement = document.getElementById("currentTime");

    if (clockElement) {
        clockElement.innerText = time;
    }

}

updateClock();
setInterval(updateClock, 1000);

/* ==========================================
   Currency Formatter
========================================== */

function formatCurrency(value) {

    return "₹ " + Number(value).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

/* ==========================================
   Dashboard Ready
========================================== */

window.addEventListener("load", () => {

    console.log("==================================");
    console.log("Land Acquisition Management System");
    console.log("Dashboard Ready");
    console.log("==================================");

});
function updateDateTime() {
    const now = new Date();

    document.getElementById("currentDateTime").innerHTML =
        now.toLocaleDateString() + " | " + now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

// Payment Progress Bar
let progress = 0;

if (totalCompensation > 0) {
    progress = (totalPaid / totalCompensation) * 100;
}

const progressBar = document.getElementById("paymentProgress");
const progressText = document.getElementById("paymentProgressText");

if (progressBar && progressText) {
    progressBar.style.width = progress.toFixed(1) + "%";
    progressText.innerText = progress.toFixed(1) + "% Paid";
}

// Compensation Summary Chart
const canvas = document.getElementById("compensationChart");

if (canvas) {
    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Land", "Tree", "Fruit", "Construction"],
            datasets: [{
                data: [
                    totalLandCompensation,
                    totalTreeCompensation,
                    totalFruitCompensation,
                    totalConstructionCompensation
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}