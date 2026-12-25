"use strict";

const UNIT_META = {
  celsius: { symbol: "°C", name: "Celsius", minimum: -273.15 },
  fahrenheit: { symbol: "°F", name: "Fahrenheit", minimum: -459.67 },
  kelvin: { symbol: "K", name: "Kelvin", minimum: 0 }
};

const form = document.getElementById("converter-form");
const temperatureInput = document.getElementById("temperature-input");
const fromUnitSelect = document.getElementById("from-unit");
const toUnitSelect = document.getElementById("to-unit");
const swapButton = document.getElementById("swap-button");
const resetButton = document.getElementById("reset-button");
const inputUnitSymbol = document.getElementById("input-unit-symbol");
const inputError = document.getElementById("input-error");
const resultPanel = document.getElementById("result-panel");
const resultValue = document.getElementById("result-value");
const resultUnit = document.getElementById("result-unit");
const resultEquation = document.getElementById("result-equation");

/**
 * Formats a result without misleading floating-point noise.
 */
function formatTemperature(value) {
  if (Math.abs(value) < 0.0000001) {
    value = 0;
  }

  const rounded = Math.round((value + Number.EPSILON) * 100000) / 100000;
  return rounded.toLocaleString("en-US", {
    maximumFractionDigits: 5,
    useGrouping: false
  });
}

/**
 * Performs one of the six supported unit conversions.
 */
function convertTemperature(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) {
    return value;
  }

  if (fromUnit === "celsius" && toUnit === "fahrenheit") {
    return (value * 9 / 5) + 32;
  }
  if (fromUnit === "fahrenheit" && toUnit === "celsius") {
    return (value - 32) * 5 / 9;
  }
  if (fromUnit === "celsius" && toUnit === "kelvin") {
    return value + 273.15;
  }
  if (fromUnit === "kelvin" && toUnit === "celsius") {
    return value - 273.15;
  }
  if (fromUnit === "fahrenheit" && toUnit === "kelvin") {
    return (value - 32) * 5 / 9 + 273.15;
  }
  if (fromUnit === "kelvin" && toUnit === "fahrenheit") {
    return (value - 273.15) * 9 / 5 + 32;
  }

  return null;
}

function setError(message) {
  temperatureInput.setAttribute("aria-invalid", "true");
  inputError.textContent = message;
  resultPanel.classList.add("error");
  const resultStatus = document.getElementById("result-status");
  if (resultStatus) {
    resultStatus.innerHTML = '<i aria-hidden="true"></i> Conversion error';
  }
  resultValue.textContent = "—";
  resultUnit.textContent = "";
  resultEquation.textContent = "Please correct the input to continue.";
}

function clearError() {
  temperatureInput.setAttribute("aria-invalid", "false");
  inputError.textContent = "";
  resultPanel.classList.remove("error");
  const resultStatus = document.getElementById("result-status");
  if (resultStatus) {
    resultStatus.innerHTML = '<i aria-hidden="true"></i> Conversion result';
  }
}

function isValidUnit(unit) {
  return Object.prototype.hasOwnProperty.call(UNIT_META, unit);
}

/**
 * Validates the input and updates the result panel.
 */
function handleConversion(event) {
  if (event) {
    event.preventDefault();
  }

  clearError();

  const rawValue = temperatureInput.value.trim();
  const fromUnit = fromUnitSelect.value;
  const toUnit = toUnitSelect.value;

  if (!isValidUnit(fromUnit) || !isValidUnit(toUnit)) {
    setError("Please choose valid temperature units.");
    return;
  }

  if (rawValue === "") {
    setError("Please enter a temperature value.");
    temperatureInput.focus();
    return;
  }

  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(rawValue)) {
    setError("Enter numbers only. Decimals and negative values are allowed.");
    temperatureInput.focus();
    return;
  }

  const value = Number(rawValue);

  if (!Number.isFinite(value)) {
    setError("Please enter a finite temperature value.");
    return;
  }

  const minimum = UNIT_META[fromUnit].minimum;
  if (value < minimum) {
    setError(`Temperature cannot be below absolute zero (${formatTemperature(minimum)}${UNIT_META[fromUnit].symbol}).`);
    return;
  }

  const converted = convertTemperature(value, fromUnit, toUnit);
  if (converted === null || !Number.isFinite(converted)) {
    setError("This conversion could not be calculated.");
    return;
  }

  const formattedInput = formatTemperature(value);
  const formattedResult = formatTemperature(converted);
  const fromSymbol = UNIT_META[fromUnit].symbol;
  const toSymbol = UNIT_META[toUnit].symbol;

  resultValue.textContent = formattedResult;
  resultUnit.textContent = toSymbol;
  resultEquation.textContent = `${formattedInput}${fromSymbol} = ${formattedResult}${toSymbol}`;
  resultPanel.style.animation = "none";
  void resultPanel.offsetWidth;
  resultPanel.style.animation = "";
  temperatureInput.setAttribute("aria-invalid", "false");
}

function updateInputUnitSymbol() {
  inputUnitSymbol.textContent = UNIT_META[fromUnitSelect.value]?.symbol || "";
}

function handleSwap() {
  const previousFrom = fromUnitSelect.value;
  const previousTo = toUnitSelect.value;

  if (!isValidUnit(previousFrom) || !isValidUnit(previousTo)) {
    setError("Please choose valid temperature units.");
    return;
  }

  fromUnitSelect.value = previousTo;
  toUnitSelect.value = previousFrom;
  updateInputUnitSymbol();
  clearError();
  handleConversion();
}

function handleReset() {
  temperatureInput.value = "25";
  fromUnitSelect.value = "celsius";
  toUnitSelect.value = "fahrenheit";
  updateInputUnitSymbol();
  clearError();
  resultValue.textContent = "77";
  resultUnit.textContent = "°F";
  resultEquation.textContent = "25°C = 77°F";
  temperatureInput.focus();
}

form.addEventListener("submit", handleConversion);
swapButton.addEventListener("click", handleSwap);
resetButton.addEventListener("click", handleReset);
fromUnitSelect.addEventListener("change", () => {
  updateInputUnitSymbol();
  clearError();
});
toUnitSelect.addEventListener("change", clearError);
temperatureInput.addEventListener("input", () => {
  clearError();
});

updateInputUnitSymbol();
