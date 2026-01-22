const unitData = { 
    time: ["seconds", "Minutes", "Hours"],
    distance: ["Meters", "Kilometers", "Miles"],
    speed: ["m/s", "km/h", "mph"]
};

function updateUnits() {
    const category = document.getElementById("category").value; 
    const fromSelect = document.getElementById("fromUnit");
    const toSelect = document.getElementById("toUnit");

    const options = unitData[category]
        .map(unit => `<option value="${unit}">${unit}</option>`)
        .join("");

    fromSelect.innerHTML = options; 
    toSelect.innerHTML = options;
}

function performConversion() {
    const val = parseFloat(document.getElementById("inputValue").value);
    const category = document.getElementById("category").value;
    const from = document.getElementById("fromUnit").value;
    const to = document.getElementById("toUnit").value;
    const display = document.getElementById("result");

    if (isNaN(val)) {
        alert("Please enter a valid number");
        return;
    }

    let result;

    if (category === "time") {
        const rates = { "seconds": 1,   "Minutes": 60,   "Hours": 3600 };
        result = (val * rates[from]) / rates[to];
    }
    else if (category === "distance") {
        const rates = { "Meters": 1,    "Kilometers": 1000,   "Miles": 1609.34 };
        result = (val * rates[from]) / rates[to];
    }
    else if (category === "speed") {
        const rates = { "m/s": 1,   "km/h": 1 / 3.6,    "mph": 1 / 2.237 };
        result = (val * rates[from]) / rates[to];
    }

    display.innerText = `Result: ${result.toFixed(3)}`;
}

// initialize dropdowns
updateUnits();
