/* =========================================
   LAND ACQUISITION MANAGEMENT SYSTEM
   add-file.js
========================================= */

const form = document.getElementById("fileForm");

let files = JSON.parse(localStorage.getItem("files")) || [];

/* ===== AUTO FILE NUMBER ===== */

const fileNumberInput = document.getElementById("fileNumber");

let highestNumber = 0;

files.forEach(file => {
    const match = String(file.fileNumber || "").match(/LA-(\d+)/i);

    if (match) {
        const number = parseInt(match[1]);

        if (number > highestNumber) {
            highestNumber = number;
        }
    }
});

if (fileNumberInput) {
    fileNumberInput.value =
        "LA-" + String(highestNumber + 1).padStart(4, "0");
}


/* ===== GET INPUTS ===== */

const landAreaInput = document.getElementById("landArea");

const landRateInput =
    document.getElementById("landRate") ||
    document.getElementById("ratePerMarla") ||
    document.getElementById("rate");

const landCompensationInput =
    document.getElementById("landCompensation");

const treeCompensationInput =
    document.getElementById("treeCompensation");

const fruitCompensationInput =
    document.getElementById("fruitCompensation");

const constructionCompensationInput =
    document.getElementById("constructionCompensation");

const totalCompensationInput =
    document.getElementById("totalCompensation");

const paidAmountInput =
    document.getElementById("paidAmount");

const balanceAmountInput =
    document.getElementById("balanceAmount");


/* ===== CONVERT LAND AREA TO MARLAS ===== */

function getTotalMarlas(areaText) {
    let kanal = 0;
    let marla = 0;
    let sft = 0;

    const kanalMatch =
        areaText.match(/(\d+(?:\.\d+)?)\s*kanal/i);

    const marlaMatch =
        areaText.match(/(\d+(?:\.\d+)?)\s*marla/i);

    const sftMatch =
        areaText.match(/(\d+(?:\.\d+)?)\s*sft/i);

    if (kanalMatch) {
        kanal = Number(kanalMatch[1]);
    }

    if (marlaMatch) {
        marla = Number(marlaMatch[1]);
    }

    if (sftMatch) {
        sft = Number(sftMatch[1]);
    }

    return (kanal * 20) + marla + (sft / 272.25);
}


/* ===== CALCULATE EVERYTHING ===== */

function calculateCompensation() {

    const areaText = landAreaInput?.value || "";

    const totalMarlas = getTotalMarlas(areaText);

    const landRate =
        Number(landRateInput?.value) || 0;

    const landCompensation =
        (totalMarlas/20) * landRate;

    if (landCompensationInput) {
        landCompensationInput.value =
            landCompensation.toFixed(2);
    }

    const treeCompensation =
        Number(treeCompensationInput?.value) || 0;

    const fruitCompensation =
        Number(fruitCompensationInput?.value) || 0;

    const constructionCompensation =
    Number(constructionCompensationInput?.value) || 0;

    const totalCompensation =
        landCompensation +
        treeCompensation +
        fruitCompensation +
        constructionCompensation;

    if (totalCompensationInput) {
        totalCompensationInput.value =
            totalCompensation.toFixed(2);
    }

    const paidAmount =
        Number(paidAmountInput?.value) || 0;

    if (balanceAmountInput) {
        balanceAmountInput.value =
            (totalCompensation - paidAmount).toFixed(2);
    }
}


/* ===== LIVE CALCULATION ===== */

[
    landAreaInput,
    landRateInput,
    treeCompensationInput,
    fruitCompensationInput,
    constructionCompensationInput,
    paidAmountInput

].forEach(input => {

    if (input) {
        input.addEventListener(
            "input",
            calculateCompensation
        );
    }

});


/* ===== DUPLICATE FILE CHECK ===== */

function fileExists(fileNumber) {

    return files.some(file =>
        String(file.fileNumber).toLowerCase() ===
        String(fileNumber).toLowerCase()
    );
}


/* ===== SAVE FILE ===== */

form.addEventListener("submit", function (e) {

    e.preventDefault();

    calculateCompensation();

    const fileNumber =
        document.getElementById("fileNumber").value.trim();

    const ownerName =
        document.getElementById("ownerName").value.trim();

    const village =
        document.getElementById("village").value.trim();


    if (!fileNumber || !ownerName || !village) {

        alert("Please fill all required fields.");

        return;
    }


    if (fileExists(fileNumber)) {

        alert("This File Number already exists.");

        return;
    }


    const file = {

        fileNumber: fileNumber,

        ownerName: ownerName,

        fatherName:
            document.getElementById("fatherName")?.value.trim() || "",

        village: village,

        khasraNo:
            document.getElementById("khasraNo")?.value.trim() || "",

        landArea:
            landAreaInput?.value.trim() || "",

        landRate:
            Number(landRateInput?.value) || 0,

        landCompensation:
            Number(landCompensationInput?.value) || 0,

        treeCompensation:
            Number(treeCompensationInput?.value) || 0,

        fruitCompensation:
            Number(fruitCompensationInput?.value) || 0,
  

        totalCompensation:
            Number(totalCompensationInput?.value) || 0,

        paidAmount:
            Number(paidAmountInput?.value) || 0,

        balanceAmount:
            Number(balanceAmountInput?.value) || 0
    };


    files.push(file);

    localStorage.setItem(
        "files",
        JSON.stringify(files)
    );

    alert("File Saved Successfully!");

    window.location.href = "all-files.html";

});


console.log("add-file.js Loaded Successfully");