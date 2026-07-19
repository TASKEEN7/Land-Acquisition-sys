/* ==========================================
   all-files.js
   Land Acquisition Management System V2
========================================== */

// Load all saved files
let files = JSON.parse(localStorage.getItem("files")) || [];

// Get table body
const tableBody = document.getElementById("tableBody");

// Display all files
function displayFiles() {

    tableBody.innerHTML = "";

    // If no files exist
    if (files.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center; padding:30px;">
                    No Land Acquisition Files Found
                </td>
            </tr>
        `;

        return;
    }

    // Create table rows
    files.forEach((file, index) => {

        const row = document.createElement("tr");
                row.innerHTML = `
            <td>${file.fileNumber || ""}</td>
            <td>${file.ownerName || ""}</td>
            <td>${file.village || ""}</td>
            <td>${file.khasraNo || ""}</td>
            <td>${file.landArea || ""}</td>

            <td>₹ ${Number(file.totalCompensation || 0).toLocaleString("en-IN")}</td>

            <td>₹ ${Number(file.paidAmount || 0).toLocaleString("en-IN")}</td>

            <td>₹ ${Number(file.balanceAmount || 0).toLocaleString("en-IN")}</td>

            <td>
                <button onclick="viewFile(${index})">
                    👁 View
                </button>

                <button onclick="editFile(${index})">
                    ✏️ Edit
                </button>

                <button onclick="deleteFile(${index})">
                    🗑️ Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

}
/* ==========================================
   View File
========================================== */

function viewFile(index) {

    localStorage.setItem("viewIndex", index);

    window.location.href = "view-file.html";

}


/* ==========================================
   Edit File
========================================== */

function editFile(index) {

    localStorage.setItem("editIndex", index);

    window.location.href = "edit-file.html";

}


/* ==========================================
   Delete File
========================================== */

function deleteFile(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this file? All payment history of this file will also be deleted."
    );

    if (!confirmDelete) {
        return;
    }

    // Get the file number before deleting the file
    const deletedFileNumber = files[index].fileNumber;

    // Delete file from files array
    files.splice(index, 1);

    // Save updated files
    localStorage.setItem(
        "files",
        JSON.stringify(files)
    );

    // Load payment history
    let paymentHistory =
        JSON.parse(localStorage.getItem("paymentHistory")) || [];

    // Delete payment records belonging to this file
    paymentHistory = paymentHistory.filter(
        payment => payment.fileNumber !== deletedFileNumber
    );

    // Save updated payment history
    localStorage.setItem(
        "paymentHistory",
        JSON.stringify(paymentHistory)
    );

    // Refresh table
    displayFiles();

    alert("File and its Payment History Deleted Successfully!");
}
/* ==========================================
   Initialize All Files Page
========================================== */

displayFiles();

console.log("all-files.js Loaded Successfully");