/* ==========================================
   payment.js
   Land Acquisition Management System V2
========================================== */

// Load saved files
let files = JSON.parse(localStorage.getItem("files")) || [];

// Load payment history
let paymentHistory =
    JSON.parse(localStorage.getItem("paymentHistory")) || [];

// Get HTML elements
const paymentForm = document.getElementById("paymentForm");
const fileSelect = document.getElementById("fileSelect");

const fileNumberInput = document.getElementById("fileNumber");
const ownerNameInput = document.getElementById("ownerName");
const villageInput = document.getElementById("village");

const totalCompensationInput =
    document.getElementById("totalCompensation");

const previousPaidInput =
    document.getElementById("previousPaid");

const currentBalanceInput =
    document.getElementById("currentBalance");

const newPaymentInput =
    document.getElementById("newPayment");

const paymentDateInput =
    document.getElementById("paymentDate");

const paymentRemarksInput =
    document.getElementById("paymentRemarks");

// Add files to dropdown
files.forEach((file, index) => {

    const option = document.createElement("option");

    option.value = index;

    option.textContent =
        `${file.fileNumber || "No File No"} - ${file.ownerName || "No Owner"}`;

    fileSelect.appendChild(option);

});
/* ==========================================
   Show Selected File Details
========================================== */

fileSelect.addEventListener("change", function () {

    const selectedIndex = this.value;

    if (selectedIndex === "") {

        fileNumberInput.value = "";
        ownerNameInput.value = "";
        villageInput.value = "";
        totalCompensationInput.value = "";
        previousPaidInput.value = "";
        currentBalanceInput.value = "";

        return;
    }

    const file = files[Number(selectedIndex)];

    fileNumberInput.value =
        file.fileNumber || "";

    ownerNameInput.value =
        file.ownerName || "";

    villageInput.value =
        file.village || "";

    totalCompensationInput.value =
        Number(file.totalCompensation || 0);

    previousPaidInput.value =
        Number(file.paidAmount || 0);

    currentBalanceInput.value =
        Number(file.balanceAmount || 0);

});
/* ==========================================
   Save New Payment
========================================== */

paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const selectedIndex = fileSelect.value;

    if (selectedIndex === "") {

        alert("Please select a file.");

        return;
    }

    const index = Number(selectedIndex);

    const file = files[index];

    const newPayment =
        Number(newPaymentInput.value || 0);

    const currentBalance =
        Number(file.balanceAmount || 0);

    // Check payment amount
    if (newPayment <= 0) {

        alert("Please enter a valid payment amount.");

        return;
    }

    // Prevent payment greater than balance
    if (newPayment > currentBalance) {

        alert("Payment amount cannot be greater than current balance.");

        return;
    }

    const newTotalPaid =
        Number(file.paidAmount || 0) + newPayment;

    const newBalance =
        Number(file.totalCompensation || 0) - newTotalPaid;
            // Update file payment details
    files[index].paidAmount = newTotalPaid;
    files[index].balanceAmount = newBalance;

    // Create payment history record
    const paymentRecord = {
        fileNumber: file.fileNumber || "",
        ownerName: file.ownerName || "",
        village: file.village || "",
        amount: newPayment,
        paymentDate: paymentDateInput.value,
        remarks: paymentRemarksInput.value.trim(),
        previousPaid: Number(file.paidAmount || 0),
        totalPaid: newTotalPaid,
        balance: newBalance
    };

    // Add payment to history
    paymentHistory.push(paymentRecord);

    // Save updated files
    localStorage.setItem(
        "files",
        JSON.stringify(files)
    );

    // Save payment history
    localStorage.setItem(
        "paymentHistory",
        JSON.stringify(paymentHistory)
    );

    alert("Payment Saved Successfully.");

    // Reset form
    paymentForm.reset();

    fileNumberInput.value = "";
    ownerNameInput.value = "";
    villageInput.value = "";
    totalCompensationInput.value = "";
    previousPaidInput.value = "";
    currentBalanceInput.value = "";

});

console.log("payment.js Loaded Successfully");