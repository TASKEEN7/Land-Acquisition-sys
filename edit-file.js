/* ===== EDIT FILE ===== */

const files = JSON.parse(localStorage.getItem("files")) || [];
const editIndex = Number(localStorage.getItem("editIndex"));
const file = files[editIndex];

/* ===== INPUTS ===== */

const fileNumberInput = document.getElementById("fileNumber");
const ownerNameInput = document.getElementById("ownerName");
const fatherNameInput = document.getElementById("fatherName");
const villageInput = document.getElementById("village");
const khasraNoInput = document.getElementById("khasraNo");

const landAreaInput = document.getElementById("landArea");
const landRateInput = document.getElementById("ratePerMarla");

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

const updateButton =
    document.getElementById("updateButton");


/* ===== LOAD EXISTING FILE ===== */

if (!file) {

    alert("File not found");

    window.location.href = "all-files.html";

} else {

    fileNumberInput.value = file.fileNumber || "";
    ownerNameInput.value = file.ownerName || "";
    fatherNameInput.value = file.fatherName || "";
    villageInput.value = file.village || "";
    khasraNoInput.value = file.khasraNo || "";

    landAreaInput.value = file.landArea || "";

    landRateInput.value =
        file.ratePerKanal ||
        file.ratePerMarla ||
        "";

    landCompensationInput.value =
        Number(file.landCompensation || 0);

    treeCompensationInput.value =
        Number(file.treeCompensation || 0);

    fruitCompensationInput.value =
        Number(file.fruitCompensation || 0);

    constructionCompensationInput.value =
        Number(file.constructionCompensation || 0);

    totalCompensationInput.value =
        Number(file.totalCompensation || 0);

    paidAmountInput.value =
        Number(file.paidAmount || 0);

    balanceAmountInput.value =
        Number(file.balanceAmount || 0);
}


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

    const areaText =
        landAreaInput.value || "";

    const totalMarlas =
        getTotalMarlas(areaText);

    const ratePerKanal =
        Number(landRateInput.value) || 0;

    const landCompensation =
        (totalMarlas / 20) * ratePerKanal;

    landCompensationInput.value =
        landCompensation.toFixed(2);


    const treeCompensation =
        Number(treeCompensationInput.value) || 0;

    const fruitCompensation =
        Number(fruitCompensationInput.value) || 0;

    const constructionCompensation =
        Number(constructionCompensationInput.value) || 0;


    const totalCompensation =
        landCompensation +
        treeCompensation +
        fruitCompensation +
        constructionCompensation;

    totalCompensationInput.value =
        totalCompensation.toFixed(2);


    const paidAmount =
        Number(paidAmountInput.value) || 0;

    const balanceAmount =
        totalCompensation - paidAmount;

    balanceAmountInput.value =
        balanceAmount.toFixed(2);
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

    input.addEventListener(
        "input",
        calculateCompensation
    );

});


/* ===== UPDATE FILE ===== */

updateButton.addEventListener("click", function () {

    calculateCompensation();

    const newFileNumber =
        fileNumberInput.value.trim();

    if (!newFileNumber) {

        alert("Please enter File Number");
        return;
    }


    /* Duplicate File Number Check */

    const duplicateExists =
        files.some((item, index) =>

            index !== editIndex &&

            String(item.fileNumber).toLowerCase() ===
            String(newFileNumber).toLowerCase()

        );

    if (duplicateExists) {

        alert("File Number already exists");
        return;
    }


    files[editIndex] = {

        ...files[editIndex],

        fileNumber:
            newFileNumber,

        ownerName:
            ownerNameInput.value.trim(),

        fatherName:
            fatherNameInput.value.trim(),

        village:
            villageInput.value.trim(),

        khasraNo:
            khasraNoInput.value.trim(),

        landArea:
            landAreaInput.value.trim(),

        ratePerKanal:
            Number(landRateInput.value) || 0,

        ratePerMarla:
            Number(landRateInput.value) || 0,

        landCompensation:
            Number(landCompensationInput.value) || 0,

        treeCompensation:
            Number(treeCompensationInput.value) || 0,

        fruitCompensation:
            Number(fruitCompensationInput.value) || 0,

        constructionCompensation:
            Number(constructionCompensationInput.value) || 0,

        totalCompensation:
            Number(totalCompensationInput.value) || 0,

        paidAmount:
            Number(paidAmountInput.value) || 0,

        balanceAmount:
            Number(balanceAmountInput.value) || 0
    };


    localStorage.setItem(
        "files",
        JSON.stringify(files)
    );


    alert("File updated successfully");


    localStorage.setItem(
        "viewIndex",
        editIndex
    );


    window.location.href =
        "view-file.html";

});