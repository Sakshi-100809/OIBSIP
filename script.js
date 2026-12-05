
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const error = document.getElementById("error");
const celsiusResult = document.getElementById("celsius");
const fahrenheitResult = document.getElementById("fahrenheit");
const kelvinResult = document.getElementById("kelvin");

convertBtn.addEventListener("click", function () {

    const value = temperatureInput.value.trim();
    const unit = unitSelect.value;

    error.textContent = "";

    if (value === "" || !Number.isFinite(Number(value))) {
        error.textContent = "Please enter a valid temperature.";
        return;
    }

    const temperature = Number(value);

    let celsius, fahrenheit, kelvin;

    // Convert input into all three units
    if (unit === "Celsius") {
        celsius = temperature;
        fahrenheit = (temperature * 9 / 5) + 32;
        kelvin = temperature + 273.15;
    }
    else if (unit === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
        fahrenheit = temperature;
        kelvin = celsius + 273.15;
    }
    else {
        kelvin = temperature;
        celsius = temperature - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;
    }

    // Check absolute zero
    if (kelvin < 0) {
        error.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    // Display results
    celsiusResult.textContent =
        "Celsius: " + celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        "Kelvin: " + kelvin.toFixed(2) + " K";
});
