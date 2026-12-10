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


async function loadWeather() {

    const weatherURL =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=46.758" +
        "&longitude=7.628" +
        "&current=temperature_2m,weather_code,wind_speed_10m" +
        "&timezone=Europe%2FZurich";

    try {

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Wetterdaten konnten nicht geladen werden.");
        }

        const data = await response.json();

        const temperature = data.current.temperature_2m;
        const wind = data.current.wind_speed_10m;
        const weatherCode = data.current.weather_code;

        document.getElementById("weather-temperature").textContent =
            temperature + " °C";

        document.getElementById("weather-description").textContent =
            getWeatherDescription(weatherCode);

        document.getElementById("weather-wind").textContent =
            "Wind: " + wind + " km/h";

    } catch (error) {

        document.getElementById("weather-temperature").textContent =
            "Wetterdaten konnten nicht geladen werden.";

        console.error(error);
    }

}


async function loadTransport() {

    const transportURL =
        "https://transport.opendata.ch/v1/stationboard" +
        "?station=Thun" +
        "&limit=3";

    try {

        const response = await fetch(transportURL);

        if (!response.ok) {
            throw new Error("ÖV-Daten konnten nicht geladen werden.");
        }

        const data = await response.json();

        const transportContainer =
            document.getElementById("transport-data");

        transportContainer.innerHTML = "";

        data.stationboard
            .slice(0, 3)
            .forEach(connection => {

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

    } catch (error) {

        document.getElementById("transport-data").textContent =
            "ÖV-Daten konnten nicht geladen werden.";

        console.error(error);
    }

}


async function loadLiveData() {

    await Promise.all([
        loadWeather(),
        loadTransport()
    ]);

}


loadLiveData();
