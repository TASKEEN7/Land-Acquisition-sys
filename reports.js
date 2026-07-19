/* ==========================================
   reports.js
   Land Acquisition Management System V2
========================================== */

// Load all saved files
const files = JSON.parse(
    localStorage.getItem("files")
) || [];

// Get report elements
const reportTotalFiles =
    document.getElementById("reportTotalFiles");

const reportTotalCompensation =
    document.getElementById("reportTotalCompensation");

const reportTotalPaid =
    document.getElementById("reportTotalPaid");

const reportTotalBalance =
    document.getElementById("reportTotalBalance");

const reportTableBody =
    document.getElementById("reportTableBody");

// Initial totals
let totalCompensation = 0;
let totalPaid = 0;
let totalBalance = 0;

// Calculate totals
files.forEach(file => {

    totalCompensation +=
        Number(file.totalCompensation || 0);

    totalPaid +=
        Number(file.paidAmount || 0);

    totalBalance +=
        Number(file.balanceAmount || 0);

});
/* ==========================================
   Update Summary Cards
========================================== */

reportTotalFiles.innerText =
    files.length;

reportTotalCompensation.innerText =
    "₹ " + totalCompensation.toLocaleString("en-IN");

reportTotalPaid.innerText =
    "₹ " + totalPaid.toLocaleString("en-IN");

reportTotalBalance.innerText =
    "₹ " + totalBalance.toLocaleString("en-IN");


/* ==========================================
   Display Detailed Report
========================================== */

reportTableBody.innerHTML = "";

if (files.length === 0) {

    reportTableBody.innerHTML = `
        <tr>
            <td colspan="8"
                style="text-align:center; padding:30px;">
                No Land Acquisition Files Found
            </td>
        </tr>
    `;

} else {

    files.forEach(file => {

        const row = document.createElement("tr");
                row.innerHTML = `
            <td>${file.fileNumber || ""}</td>
            <td>${file.ownerName || ""}</td>
            <td>${file.village || ""}</td>
            <td>${file.khasraNo || ""}</td>
            <td>${file.landArea || ""}</td>

            <td>
                ₹ ${Number(file.totalCompensation || 0)
                    .toLocaleString("en-IN")}
            </td>

            <td>
                ₹ ${Number(file.paidAmount || 0)
                    .toLocaleString("en-IN")}
            </td>

            <td>
                ₹ ${Number(file.balanceAmount || 0)
                    .toLocaleString("en-IN")}
            </td>
        `;

        reportTableBody.appendChild(row);

    });

}

console.log("reports.js Loaded Successfully");