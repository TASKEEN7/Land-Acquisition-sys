/* ===== VIEW FILE ===== */

const files = JSON.parse(localStorage.getItem("files")) || [];

/* Get selected file */
const selectedIndex = localStorage.getItem("viewIndex");

const file = files[selectedIndex];

/* Format money */
function formatMoney(value) {
    return "₹ " + Number(value || 0).toLocaleString("en-IN");
}

/* Show file details */
if (file) {

    document.getElementById("fileNumber").textContent =
        file.fileNumber || "-";

    document.getElementById("ownerName").textContent =
        file.ownerName || "-";

    document.getElementById("fatherName").textContent =
        file.fatherName || "-";

    document.getElementById("village").textContent =
        file.village || "-";

    document.getElementById("khasraNo").textContent =
        file.khasraNo || "-";

    document.getElementById("landArea").textContent =
        file.landArea || "-";

    document.getElementById("landCompensation").textContent =
        formatMoney(file.landCompensation);

    document.getElementById("treeCompensation").textContent =
        formatMoney(file.treeCompensation);

    document.getElementById("fruitCompensation").textContent =
        formatMoney(file.fruitCompensation);

    document.getElementById("constructionCompensation").textContent =
        formatMoney(file.constructionCompensation);

    document.getElementById("totalCompensation").textContent =
        formatMoney(file.totalCompensation);

    document.getElementById("paidAmount").textContent =
        formatMoney(file.paidAmount);

    document.getElementById("balanceAmount").textContent =
        formatMoney(file.balanceAmount);

} else {

    alert("File not found");

    window.location.href = "all-files.html";
}


/* ===== EDIT CURRENT FILE ===== */

function editCurrentFile() {

    localStorage.setItem(
        "editFileIndex",
        selectedIndex
    );

    window.location.href = "edit-file.html";
}
function deleteCurrentFile() {

    if (!confirm("Are you sure you want to delete this file?")) {
        return;
    }

    files.splice(selectedIndex, 1);

    localStorage.setItem("files", JSON.stringify(files));

    alert("File deleted successfully.");

    window.location.href = "all-files.html";
}