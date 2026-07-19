/* ==========================================
   export.js
   Land Acquisition Management System V2
========================================== */

// Load saved files
const files =
    JSON.parse(localStorage.getItem("files")) || [];

// Load payment history
const paymentHistory =
    JSON.parse(localStorage.getItem("paymentHistory")) || [];

// Update export summary
document.getElementById("exportTotalFiles").innerText =
    files.length;

document.getElementById("exportTotalPayments").innerText =
    paymentHistory.length;


/* ==========================================
   Download CSV File
========================================== */

function downloadCSV(csvContent, fileName) {

    // Add UTF-8 BOM for Excel compatibility
    const BOM = "\uFEFF";

    const blob = new Blob(
        [BOM + csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}
/* ==========================================
   Export All Files to CSV
========================================== */

function exportFilesCSV() {

    if (files.length === 0) {

        alert("No files available to export.");

        return;
    }

    const headers = [
        "File Number",
        "Owner Name",
        "Father / Husband Name",
        "Village",
        "Khasra Number",
        "Land Area",
        "Land Compensation",
        "Total Compensation",
        "Paid Amount",
        "Balance Amount"
    ];

    const rows = files.map(file => [

        file.fileNumber || "",
        file.ownerName || "",
        file.fatherName || "",
        file.village || "",
        file.khasraNo || "",
        file.landArea || "",
        file.landCompensation || 0,
        file.totalCompensation || 0,
        file.paidAmount || 0,
        file.balanceAmount || 0

    ]);

    const csvRows = [headers, ...rows];

    const csvContent = csvRows
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");

    downloadCSV(
        csvContent,
        "Land_Acquisition_Files.csv"
    );

}
/* ==========================================
   Export Payment History to CSV
========================================== */

function exportPaymentsCSV() {

    if (paymentHistory.length === 0) {

        alert("No payment history available to export.");

        return;
    }

    const headers = [
        "File Number",
        "Owner Name",
        "Village",
        "Payment Date",
        "Payment Amount",
        "Previous Paid",
        "Total Paid",
        "Balance",
        "Remarks"
    ];

    const rows = paymentHistory.map(record => [

        record.fileNumber || "",
        record.ownerName || "",
        record.village || "",
        record.paymentDate || "",
        record.amount || 0,
        record.previousPaid || 0,
        record.totalPaid || 0,
        record.balance || 0,
        record.remarks || ""

    ]);

    const csvRows = [headers, ...rows];

    const csvContent = csvRows
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");

    downloadCSV(
        csvContent,
        "Payment_History.csv"
    );

}

console.log("export.js Loaded Successfully");