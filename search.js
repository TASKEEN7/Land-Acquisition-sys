// ======================================
// Search Module
// Land Acquisition Management System
// ======================================

// Load files from Local Storage
let files = JSON.parse(localStorage.getItem("files")) || [];

// HTML Elements
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

// Search Function
function searchFile() {

    const keyword = searchInput.value.trim().toLowerCase();

    searchResults.innerHTML = "";

    if (keyword === "") {
        alert("Please enter File Number, Owner Name, Village or Khasra Number.");
        return;
    }

    const filteredFiles = files.filter(file => {

        return (
            String(file.fileNumber || "").toLowerCase().includes(keyword) ||
            String(file.ownerName || "").toLowerCase().includes(keyword) ||
            String(file.village || "").toLowerCase().includes(keyword) ||
            String(file.khasraNo || "").toLowerCase().includes(keyword)
        );

    });

    if (filteredFiles.length === 0) {

        searchResults.innerHTML = `
            <tr>
                <td colspan="9" style="text-align:center;color:red;font-weight:bold;">
                    No Record Found
                </td>
            </tr>
        `;

        return;
    }
        filteredFiles.forEach(file => {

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
                <button onclick="viewFile('${file.fileNumber}')">
                    👁 View
                </button>
            </td>
        `;

        searchResults.appendChild(row);

    });

}
// ======================================
// Clear Search
// ======================================

function clearSearch() {

    searchInput.value = "";
    searchResults.innerHTML = "";
    searchInput.focus();

}

// ======================================
// View File Details
// ======================================

function viewFile(fileNumber) {

    const file = files.find(f => String(f.fileNumber) === String(fileNumber));

    if (!file) {
        alert("File not found.");
        return;
    }

    alert(
        "File Number : " + (file.fileNumber || "") +
        "\nOwner Name : " + (file.ownerName || "") +
        "\nFather Name : " + (file.fatherName || "") +
        "\nVillage : " + (file.village || "") +
        "\nKhasra No : " + (file.khasraNo || "") +
        "\nLand Area : " + (file.landArea || "") +
        "\n\nTotal Compensation : ₹ " +
        Number(file.totalCompensation || 0).toLocaleString("en-IN") +
        "\nPaid Amount : ₹ " +
        Number(file.paidAmount || 0).toLocaleString("en-IN") +
        "\nBalance : ₹ " +
        Number(file.balanceAmount || 0).toLocaleString("en-IN")
    );

}
// ======================================
// Live Search (Search while typing)
// ======================================

searchInput.addEventListener("keyup", function () {

    if (searchInput.value.trim() === "") {
        searchResults.innerHTML = "";
        return;
    }

    searchFile();

});

// ======================================
// Refresh data when page opens
// ======================================

window.onload = function () {

    files = JSON.parse(localStorage.getItem("files")) || [];

};

console.log("Search Module Loaded Successfully");