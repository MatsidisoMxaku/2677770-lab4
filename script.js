const input = document.getElementById('country-input');
const searchBtn = document.getElementById('search-btn');
const spinner = document.getElementById('loading-spinner');
const countryInfo = document.getElementById('country-info');
const borderingSection = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');

async function searchCountry(countryName) {
    if (!countryName) {
        errorMessage.textContent = "Please enter a country name.";
        return;
    }

    try {
        // Clear previous results
        errorMessage.textContent = "";
        countryInfo.innerHTML = "";
        borderingSection.innerHTML = "";

        // Show spinner
        spinner.classList.remove('hidden');

        // Fetch country
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

        if (!response.ok) {
            throw new Error("Country not found.");
        }

        const data = await response.json();
        const country = data[0];

        // Display main country info
        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" width="150">
        `;

        // Fetch bordering countries
        if (country.borders) {
            for (let code of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
                const borderData = await borderResponse.json();
                const borderCountry = borderData[0];

                borderingSection.innerHTML += `
                    <div class="border-item">
                        <p>${borderCountry.name.common}</p>
                        <img src="${borderCountry.flags.svg}" width="80">
                    </div>
                `;
            }
        } else {
            borderingSection.innerHTML = "<p>No bordering countries.</p>";
        }

    } catch (error) {
        errorMessage.textContent = error.message;
    } finally {
        spinner.classList.add('hidden');
    }
}

// Button click
searchBtn.addEventListener('click', () => {
    searchCountry(input.value.trim());
});

// Press Enter
input.addEventListener('keypress', (e) => {
    if (e.key === "Enter") {
        searchCountry(input.value.trim());
    }
});