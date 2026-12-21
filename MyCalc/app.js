// Each category: unit label-> factor to a base unit.
// Temperature is special-cased because it's offset, not just scaled.
const categories = {
    Length: {
        meters: 1,
        kilometers: 1000,
        miles: 1609.344,
        feet: 0.3048,
        inches: 0.0254,
    },
    Weight: {
        kilograms: 1,
        grams: 0.001,
        pounds: 0.45359237,
        ounces: 0.0283495231,
    },
    Temperature: { celsius: 1, fahrenheit: 1, kelvin: 1 },
};

const $ = (id) => document.getElementById(id);
const categoryEl = $("category");
const fromUnitEl = $("fromUnit");
const toUnitEl = $("toUnit");
const fromValueEl = $("fromValue");
const toValueEl = $("toValue");

//Populate category dropdown
for (const name of Object.keys(categories)) {
    categoryEl.add(new Option(name, name));
}

function fillUnits() {
    const units = Object.keys(categories[categoryEl.value]);
    fromUnitEl.innerHTML = "";
    toUnitEl.innerHTML = "";
    for (const u of units) {
        fromUnitEl.add(new Option(u, u));
        toUnitEl.add(new Option(u, u));
    }
    toUnitEl.selectedIndex = 1; // pick a different default
    convert();
}

function convert() {
    const value = parseFloat(fromValueEl.value);
    if (Number.isNaN(value)) { toValueEl.value = ""; return; }

    const cat = categoryEl.value;
    const from = fromUnitEl.value;
    const to = toUnitEl.value;

    let result;
    if (cat === "Temperature") {
        const c = toCelsius(value, from);
        result = fromCelsius(c, to);
    } else {
        const base = value * categories[cat][from];
        result = base / categories[cat][to];
    }
    toValueEl.value = Number(result.toFixed(6));
}

// Temperature helpers (base = Celsius)
const toCelsius = (v, unit) => ({
    celsius: v,
    fahrenheit: (v - 32) * 5 / 9,
    kelvin: v - 273.15,
}[unit]);

const fromCelsius = (c, unit) => ({
    celsius: c,
    fahrenheit: c * 9 / 5 + 32,
    kelvin: c + 273.15,
}[unit]);

// Events
categoryEl.addEventListener("change", fillUnits);
fromValueEl.addEventListener("input", convert);
fromUnitEl.addEventListener("change", convert);
toUnitEl.addEventListener("change", convert);
$("swap").addEventListener("click", () => {
    const f = fromUnitEl.value, t = toUnitEl.value;
    fromUnitEl.value = t;
    toUnitEl.value = f;
    convert();
});

//Init
fillUnits();