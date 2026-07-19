/* ==========================================
   payment-history.js
   Land Acquisition Management System V2
========================================== */

// Load payment history
let paymentHistory =
    JSON.parse(localStorage.getItem("paymentHistory")) || [];

// Get HTML elements
const paymentHistoryBody =
    document.getElementById("paymentHistoryBody");

const paymentSearch =
    document.getElementById("paymentSearch");


/* ==========================================
   Display Payment History
========================================== */

function displayPaymentHistory(records = paymentHistory) {

    paymentHistoryBody.innerHTML = "";

    // If no payment records exist
    if (records.length === 0) {

        paymentHistoryBody.innerHTML = `
            <tr>
                <td colspan="8"
                    style="text-align:center; padding:30px;">
                    No Payment History Found
                </td>
            </tr>
        `;

        return;
    }

    // Create payment rows
    records.forEach(record => {

        const row = document.createElement("tr");
                row.innerHTML = `
            <td>${record.fileNumber || ""}</td>

            <td>${record.ownerName || ""}</td>

            <td>${record.village || ""}</td>

            <td>${record.paymentDate || ""}</td>

            <td>
                ₹ ${Number(record.amount || 0).toLocaleString("en-IN")}
            </td>

            <td>
                ₹ ${Number(record.totalPaid || 0).toLocaleString("en-IN")}
            </td>

            <td>
                ₹ ${Number(record.balance || 0).toLocaleString("en-IN")}
            </td>

            <td>${record.remarks || "-"}</td>
        `;

        paymentHistoryBody.appendChild(row);

    });

}
/* ==========================================
   Search Payment History
========================================== */

paymentSearch.addEventListener("input", function () {

    const searchText = this.value
        .trim()
        .toLowerCase();

    const filteredRecords = paymentHistory.filter(record => {

        return (
            String(record.fileNumber || "")
                .toLowerCase()
                .includes(searchText) ||

            String(record.ownerName || "")
                .toLowerCase()
                .includes(searchText) ||

            String(record.village || "")
                .toLowerCase()
                .includes(searchText)
        );

    });

    displayPaymentHistory(filteredRecords);

});


/* ==========================================
   Initialize Payment History
========================================== */

displayPaymentHistory();

console.log("payment-history.js Loaded Successfully");