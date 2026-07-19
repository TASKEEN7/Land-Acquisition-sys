/* ==========================================
   statistics.js
   Land Acquisition Management System V2
========================================== */

// Load saved files
const files =
    JSON.parse(localStorage.getItem("files")) || [];

// Load payment history
const paymentHistory =
    JSON.parse(localStorage.getItem("paymentHistory")) || [];

// Create unique owners list
const owners = new Set();

// Initial totals
let totalCompensation = 0;
let totalPaid = 0;
let totalBalance = 0;

let fullyPaidFiles = 0;
let partiallyPaidFiles = 0;
let unpaidFiles = 0;


// Calculate statistics
files.forEach(file => {

    if (file.ownerName) {
        owners.add(
            file.ownerName.trim().toLowerCase()
        );
    }

    const compensation =
        Number(file.totalCompensation || 0);

    const paid =
        Number(file.paidAmount || 0);

    const balance =
        Number(file.balanceAmount || 0);


    // Calculate financial totals
    totalCompensation += compensation;

    totalPaid += paid;

    totalBalance += balance;


    // Calculate payment status
    if (balance === 0 && paid > 0) {

        fullyPaidFiles++;

    } else if (paid > 0 && balance > 0) {

        partiallyPaidFiles++;

    } else {

        unpaidFiles++;

    }

});


/* ==========================================
   Update Statistics Cards
========================================== */

document.getElementById("statsTotalFiles").innerText =
    files.length;

document.getElementById("statsTotalOwners").innerText =
    owners.size;

document.getElementById("statsTotalCompensation").innerText =
    "₹ " + totalCompensation.toLocaleString("en-IN");

document.getElementById("statsTotalPaid").innerText =
    "₹ " + totalPaid.toLocaleString("en-IN");

document.getElementById("statsTotalBalance").innerText =
    "₹ " + totalBalance.toLocaleString("en-IN");

document.getElementById("statsTotalPayments").innerText =
    paymentHistory.length;


// Payment status cards
document.getElementById("statsFullyPaidFiles").innerText =
    fullyPaidFiles;

document.getElementById("statsPartiallyPaidFiles").innerText =
    partiallyPaidFiles;

document.getElementById("statsUnpaidFiles").innerText =
    unpaidFiles;


/* ==========================================
   Update Compensation Overview Table
========================================== */

document.getElementById("tableTotalCompensation").innerText =
    "₹ " + totalCompensation.toLocaleString("en-IN");

document.getElementById("tableTotalPaid").innerText =
    "₹ " + totalPaid.toLocaleString("en-IN");

document.getElementById("tableTotalBalance").innerText =
    "₹ " + totalBalance.toLocaleString("en-IN");


console.log("statistics.js Loaded Successfully");