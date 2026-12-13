let transportData = [];
let currentPage = 1;

const itemsPerPage = 3;

const WEATHER_CACHE_TIME = 5 * 60 * 1000;
const TRANSPORT_CACHE_TIME = 1 * 60 * 1000;


function getWeatherDescription(code) {

    if (code === 0) {
        return "Klar";
    }

    if (code === 1 || code === 2 || code === 3) {
        return "Teilweise bewölkt";
    }

    if (code === 45 || code === 48) {
        return "Nebel";
    }

    if (code >= 51 && code <= 67) {
        return "Regen";
    }

    if (code >= 71 && code <= 77) {
        return "Schnee";
    }

    if (code >= 80 && code <= 82) {
        return "Regenschauer";
    }

    if (code >= 95) {
        return "Gewitter";
    }

    return "Unbekanntes Wetter";
}


function displayWeather(data) {

    const temperature =
        data.current.temperature_2m;

    const wind =
        data.current.wind_speed_10m;

    const weatherCode =
        data.current.weather_code;


    document.getElementById("weather-temperature").textContent =
        temperature + " °C";

    document.getElementById("weather-description").textContent =
        getWeatherDescription(weatherCode);

    document.getElementById("weather-wind").textContent =
        "Wind: " + wind + " km/h";
}


async function loadWeather() {

    const cachedWeather =
        localStorage.getItem("weatherData");

    const cachedTimestamp =
        localStorage.getItem("weatherTimestamp");


    if (
        cachedWeather &&
        cachedTimestamp &&
        Date.now() - Number(cachedTimestamp) < WEATHER_CACHE_TIME
    ) {

        try {

            const data =
                JSON.parse(cachedWeather);

            displayWeather(data);

            return;

        } catch (error) {

            localStorage.removeItem("weatherData");
            localStorage.removeItem("weatherTimestamp");

        }

    }


    const weatherURL =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=46.758" +
        "&longitude=7.628" +
        "&current=temperature_2m,weather_code,wind_speed_10m" +
        "&timezone=Europe%2FZurich";


    try {

        const response =
            await fetch(weatherURL);

        if (!response.ok) {
            throw new Error(
                "Wetterdaten konnten nicht geladen werden."
            );
        }


        const data =
            await response.json();


        localStorage.setItem(
            "weatherData",
            JSON.stringify(data)
        );

        localStorage.setItem(
            "weatherTimestamp",
            Date.now().toString()
        );


        displayWeather(data);


    } catch (error) {

        document.getElementById("weather-temperature").textContent =
            "Wetterdaten konnten nicht geladen werden.";

        console.error(error);
    }

}


function displayTransportPage() {

    const transportContainer =
        document.getElementById("transport-data");

    transportContainer.innerHTML = "";


    const start =
        (currentPage - 1) * itemsPerPage;

    const end =
        start + itemsPerPage;

    const pageConnections =
        transportData.slice(start, end);


    pageConnections.forEach(connection => {

        const departure =
            new Date(connection.stop.departure);

        const departureTime =
            departure.toLocaleTimeString("de-CH", {
                hour: "2-digit",
                minute: "2-digit"
            });


        const platform =
            connection.stop.platform || "–";


        const item =
            document.createElement("div");

        item.classList.add("transport-item");


        const title =
            document.createElement("div");

        title.classList.add("transport-title");

        title.textContent =
            connection.category + " " +
            connection.number +
            " → " +
            connection.to;


        const details =
            document.createElement("div");

        details.classList.add("transport-details");

        details.textContent =
            "Abfahrt: " +
            departureTime +
            " | Gleis: " +
            platform;


        item.appendChild(title);
        item.appendChild(details);

        transportContainer.appendChild(item);

    });


    const totalPages =
        Math.ceil(
            transportData.length / itemsPerPage
        );


    document.getElementById("page-info").textContent =
        "Seite " +
        currentPage +
        " / " +
        totalPages;


    document.getElementById("prev-page").disabled =
        currentPage === 1;


    document.getElementById("next-page").disabled =
        currentPage === totalPages;

}


async function loadTransport() {

    const cachedTransport =
        localStorage.getItem("transportData");

    const cachedTimestamp =
        localStorage.getItem("transportTimestamp");


    if (
        cachedTransport &&
        cachedTimestamp &&
        Date.now() - Number(cachedTimestamp) < TRANSPORT_CACHE_TIME
    ) {

        try {

            transportData =
                JSON.parse(cachedTransport);

            currentPage = 1;

            displayTransportPage();

            return;

        } catch (error) {

            localStorage.removeItem("transportData");
            localStorage.removeItem("transportTimestamp");

        }

    }


    const transportURL =
        "https://transport.opendata.ch/v1/stationboard" +
        "?station=Thun" +
        "&limit=9";


    try {

        const response =
            await fetch(transportURL);

        if (!response.ok) {
            throw new Error(
                "ÖV-Daten konnten nicht geladen werden."
            );
        }


        const data =
            await response.json();


        transportData =
            data.stationboard;


        localStorage.setItem(
            "transportData",
            JSON.stringify(transportData)
        );

        localStorage.setItem(
            "transportTimestamp",
            Date.now().toString()
        );


        currentPage = 1;

        displayTransportPage();


    } catch (error) {

        document.getElementById("transport-data").textContent =
            "ÖV-Daten konnten nicht geladen werden.";

        console.error(error);
    }

}


document
    .getElementById("prev-page")
    .addEventListener("click", function () {

        if (currentPage > 1) {

            currentPage--;

            displayTransportPage();

        }

    });


document
    .getElementById("next-page")
    .addEventListener("click", function () {

        const totalPages =
            Math.ceil(
                transportData.length /
                itemsPerPage
            );


        if (currentPage < totalPages) {

            currentPage++;

            displayTransportPage();

        }

    });


async function loadLiveData() {

    await Promise.all([
        loadWeather(),
        loadTransport()
    ]);

}


loadLiveData();
