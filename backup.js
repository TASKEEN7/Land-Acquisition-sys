/* ==========================================
   backup.js
   Land Acquisition Management System V2
========================================== */

// Load system data
let files =
    JSON.parse(localStorage.getItem("files")) || [];

let paymentHistory =
    JSON.parse(localStorage.getItem("paymentHistory")) || [];

// Get HTML elements
const backupTotalFiles =
    document.getElementById("backupTotalFiles");

const backupTotalPayments =
    document.getElementById("backupTotalPayments");

const restoreFile =
    document.getElementById("restoreFile");

// Update backup summary
backupTotalFiles.innerText =
    files.length;

backupTotalPayments.innerText =
    paymentHistory.length;


/* ==========================================
   Create Backup
========================================== */

function createBackup() {

    const backupData = {

        system:
            "Land Acquisition Management System V2",

        backupDate:
            new Date().toISOString(),

        files:
            files,

        paymentHistory:
            paymentHistory

    };
        // Convert backup data to JSON
    const jsonData =
        JSON.stringify(backupData, null, 2);

    // Create backup file
    const blob = new Blob(
        [jsonData],
        {
            type: "application/json"
        }
    );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    // Create backup file name with date
    const today =
        new Date().toISOString().split("T")[0];

    link.href = url;

    link.download =
        "Land_Acquisition_Backup_" +
        today +
        ".json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    alert("Backup Created Successfully.");

}
/* ==========================================
   Restore Backup
========================================== */

restoreFile.addEventListener("change", function (event) {

    const selectedFile = event.target.files[0];

    if (!selectedFile) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {

        try {

            const backupData =
                JSON.parse(e.target.result);

            // Validate backup file
            if (
                !Array.isArray(backupData.files) ||
                !Array.isArray(backupData.paymentHistory)
            ) {

                alert("Invalid Backup File.");

                restoreFile.value = "";

                return;
            }

            const confirmRestore = confirm(
                "Restoring this backup will replace current data. Continue?"
            );

            if (!confirmRestore) {

                restoreFile.value = "";

                return;
            }

            // Restore files
            localStorage.setItem(
                "files",
                JSON.stringify(backupData.files)
            );

            // Restore payment history
            localStorage.setItem(
                "paymentHistory",
                JSON.stringify(backupData.paymentHistory)
            );

            alert("Backup Restored Successfully.");

            // Reload page
            window.location.reload();

        } catch (error) {

            alert("Unable to restore backup. Invalid JSON file.");

            restoreFile.value = "";

        }

    };

    reader.readAsText(selectedFile);

});

console.log("backup.js Loaded Successfully");