
const params = new URLSearchParams(window.location.search);

// Get values from URL
const countryName = params.get("name");
const flag = params.get("flag");
const population = params.get("population");
const region = params.get("region");
const subRegion = params.get("subRegion");
const capital = params.get("capital");
const currencies = params.get("currencies");
const languages = params.get("languages");

function backButtonHandler() {
    window.location.href = "index.html";
}
// Display values in HTML
document.getElementById("country-name").textContent = countryName;

const countryFlag = document.getElementById("country-flag");
countryFlag.src = flag;
countryFlag.alt = `${countryName} flag`;

document.getElementById("population").textContent =
    Number(population).toLocaleString();

document.getElementById("region").textContent = region;
document.getElementById("sub-region").textContent = subRegion;
document.getElementById("capital").textContent = capital;
document.getElementById("currencies").textContent = currencies;
document.getElementById("languages").textContent = languages;

// Back button
document.getElementById("back-btn").addEventListener("click",backButtonHandler)
