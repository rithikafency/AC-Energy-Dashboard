
let temperature = 26.5;
let humidity = 58;
let energy = 3.42;

let peoplePresent = true;
let acIsOn = true;

// Display sensor readings
document.getElementById("temperature").innerText =
    temperature + "°";

document.getElementById("humidity").innerText =
    humidity + "%";

document.getElementById("energy").innerText =
    energy.toFixed(2);

// Display occupancy
function updatePresence() {
    const presence = document.getElementById("presence");
    const dot = document.getElementById("presenceDot");

    if (peoplePresent) {
        presence.innerText = "Occupied";
        dot.style.background = "#42d6bd";
    } else {
        presence.innerText = "Empty";
        dot.style.background = "#8295aa";
    }
}

// Display AC status
function updateAC() {
    document.getElementById("acStatus")?.innerText;
    document.getElementById("acDisplay").innerText =
        acIsOn ? "AC is ON" : "AC is OFF";

    document.getElementById("acTemp").innerText =
        acIsOn ? temperature.toFixed(0) + "°" : "--";

    document.getElementById("acPill").innerText =
        acIsOn ? "● RUNNING" : "● OFF";

    document.getElementById("acPill").style.color =
        acIsOn ? "#42d6bd" : "#a0adbb";

    document.getElementById("acPill").style.background =
        acIsOn ? "#153b39" : "#29394d";

    document.getElementById("acToggle").classList.toggle(
        "on", acIsOn
    );
}

// Demo AC button
function toggleAC() {
    acIsOn = !acIsOn;
    updateAC();
}

updatePresence();
updateAC();
