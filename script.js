const countryCardsContainer = document.getElementById('country-cards-container');
const countrySearch = document.getElementById('country-search');
const regionFilter = document.getElementById('region-filter');
const populationFilter = document.getElementById('population-filter');
const showMoreBtn = document.getElementById('show-more-btn');
const errorMessage = document.getElementById('error-message');

let displayCount = 12;
let countries = data;

function getFormattedNames(items) {
    let names = "";

    for (let i = 0; i < items.length; i++) {
        names += items[i].name;

        if (i < items.length - 1) {
            names += ", ";
        }
    }

    return names;
}
function countryCardHandler(country) {
    let queryString =
        "?name=" +
        encodeURIComponent(country.name.official) +
        "&flag=" +
        encodeURIComponent(country.flags.svg) +
        "&population=" +
        country.population +
        "&region=" +
        country.region +
        "&subRegion=" +
        encodeURIComponent(country.subregion) +
        "&capital=" +
        encodeURIComponent(country.capital) +
        "&currencies=" +
        encodeURIComponent(getFormattedNames(country.currencies)) +
        "&languages=" +
        encodeURIComponent(getFormattedNames(country.languages));

    window.location.href = "details.html" + queryString;
}
function populateCountryCards() {
    countryCardsContainer.innerHTML = "";
    errorMessage.textContent = "";
    console.log("Country cards array length:", countries.length);

if (countries.length === 0) {
    errorMessage.textContent =
        "No country found matching the search criteria.";
    showMoreBtn.style.display = "none";
    return;
}
    const loopCounter = Math.min(displayCount, countries.length);
    for (let i = 0; i < loopCounter; i++) {
        const country = countries[i];
        // console.log(countries[0]);
        // console.log(countries[0].flags.png);

        //Create Card
        const card = document.createElement('div');
        card.classList.add("country-card");
        //Register click event
card.addEventListener("click", () => countryCardHandler(country));
        //create flag image
        const flag = document.createElement('img');
        flag.src = country.flags.png;
        flag.alt = `${country.name.common} flag`;
        flag.classList.add("country-flag");

        //Create country name
        const name = document.createElement('h2');
        name.textContent = country.name.official;
        //Create population
        const population = document.createElement('p');
        population.innerHTML = `<strong>Population : </strong> ${country.population.toLocaleString()}`;

        //Create capital
        const capital = document.createElement('p');
        capital.innerHTML = `<strong>Capital : </strong> ${country.capital.toLowerCase()}`;

        //create region
        const region = document.createElement('p');
        region.innerHTML = `<strong>Region : </strong>${country.region}`

        //Append elements to card
        card.append(flag, name, population, capital, region);

        //Append card to container
        countryCardsContainer.appendChild(card);

    }
    //show or hide show more button

    if (displayCount >= countries.length) {
        showMoreBtn.style.display = "none";
    } else {
        showMoreBtn.style.display = "block";
    }
}


//filter Countries
function filterData() {
    const inputValue = countrySearch.value.toLowerCase().trim();
    const selectedRegion = regionFilter.value;
    const populationValue = populationFilter.value;

    // Validate country name
    let regex = new RegExp(/^[a-zA-Z -]*$/);

    if (!regex.test(inputValue)) {
        errorMessage.textContent = "Enter valid Country Name.";
        countryCardsContainer.innerHTML = "";
        showMoreBtn.style.display = "none";
        return;
    }

    // Validate population
    if (populationValue !== "" && Number(populationValue) > 1500000000) {
        errorMessage.textContent =
            "Country's population cannot be greater than 1.5 billion.";
        countryCardsContainer.innerHTML = "";
        showMoreBtn.style.display = "none";
        return;
    }

    // Filter countries
    countries = data.filter(country => {
        const matchName = country.name.official
            .toLowerCase()
            .includes(inputValue);

        const matchRegion =
            selectedRegion === "" || country.region === selectedRegion;

        const matchPopulation =
            populationValue === "" ||
            Number(populationValue) <= country.population;

        return matchName && matchRegion && matchPopulation;
    });

    // Reset display count after filtering
    displayCount = 12;

    // Display filtered countries
    populateCountryCards();
}

//country name search
countrySearch.addEventListener('input', filterData);

//Region Dropdown
regionFilter.addEventListener('change', filterData);

//Population filter
populationFilter.addEventListener('input', filterData);

//show more btn
showMoreBtn.addEventListener("click",()=>{
    displayCount+=10;
    populateCountryCards();
});
//Load page
document.addEventListener('DOMContentLoaded', () => {
    populateCountryCards();
})