/* ==========================================
   settings.js
   Land Acquisition Management System V2
========================================== */

// Get HTML elements
const settingsForm =
    document.getElementById("settingsForm");

const departmentNameInput =
    document.getElementById("departmentName");

const divisionNameInput =
    document.getElementById("divisionName");

const userNameInput =
    document.getElementById("userName");

const appVersionInput =
    document.getElementById("appVersion");


/* ==========================================
   Load Saved Settings
========================================== */

const savedSettings =
    JSON.parse(localStorage.getItem("systemSettings")) || null;

if (savedSettings) {

    departmentNameInput.value =
        savedSettings.departmentName ||
        "Land Acquisition Section";

    divisionNameInput.value =
        savedSettings.divisionName ||
        "Flood Spill Channel Division, Narbal";

    userNameInput.value =
        savedSettings.userName || "";

    appVersionInput.value =
        savedSettings.appVersion || "2.0";

}
/* ==========================================
   Save Settings
========================================== */

settingsForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const settings = {

        departmentName:
            departmentNameInput.value.trim(),

        divisionName:
            divisionNameInput.value.trim(),

        userName:
            userNameInput.value.trim(),

        appVersion:
            appVersionInput.value

    };

    localStorage.setItem(
        "systemSettings",
        JSON.stringify(settings)
    );

    alert("Settings Saved Successfully.");

});


/* ==========================================
   Reset Settings
========================================== */

function resetSettings() {

    const confirmReset = confirm(
        "Are you sure you want to reset settings?"
    );

    if (!confirmReset) {
        return;
    }

    localStorage.removeItem("systemSettings");

    departmentNameInput.value =
        "Land Acquisition Section";

    divisionNameInput.value =
        "Flood Spill Channel Division, Narbal";

    userNameInput.value = "";

    appVersionInput.value = "2.0";

    alert("Settings Reset Successfully.");

}

console.log("settings.js Loaded Successfully");