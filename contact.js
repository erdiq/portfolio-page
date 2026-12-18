let transportData = [];
let currentPage = 1;
let currentWeatherData = null;

const itemsPerPage = 3;

const WEATHER_CACHE_TIME = 5 * 60 * 1000;
const TRANSPORT_CACHE_TIME = 1 * 60 * 1000;


/* =========================
   DYNAMISCHE ÜBERSETZUNGEN
========================= */

const contactTranslations = {

    de: {

        clear: "Klar",
        partlyCloudy: "Teilweise bewölkt",
        fog: "Nebel",
        rain: "Regen",
        snow: "Schnee",
        showers: "Regenschauer",
        thunderstorm: "Gewitter",
        unknownWeather: "Unbekanntes Wetter",

        wind: "Wind",

        departure: "Abfahrt",
        platform: "Gleis",
        page: "Seite",

        weatherError:
            "Wetterdaten konnten nicht geladen werden.",

        transportError:
            "ÖV-Daten konnten nicht geladen werden.",

        formSending:
            "Nachricht wird gesendet...",

        formSuccess:
            "✅ Vielen Dank für deine Nachricht!",

        formError:
            "❌ Die Nachricht konnte nicht gesendet werden."

    },


    en: {

        clear: "Clear",
        partlyCloudy: "Partly cloudy",
        fog: "Fog",
        rain: "Rain",
        snow: "Snow",
        showers: "Showers",
        thunderstorm: "Thunderstorm",
        unknownWeather: "Unknown weather",

        wind: "Wind",

        departure: "Departure",
        platform: "Platform",
        page: "Page",

        weatherError:
            "Weather data could not be loaded.",

        transportError:
            "Public transport data could not be loaded.",

        formSending:
            "Message is being sent...",

        formSuccess:
            "✅ Thank you for your message!",

        formError:
            "❌ The message could not be sent."

    },


    fr: {

        clear: "Dégagé",
        partlyCloudy: "Partiellement nuageux",
        fog: "Brouillard",
        rain: "Pluie",
        snow: "Neige",
        showers: "Averses",
        thunderstorm: "Orage",
        unknownWeather: "Météo inconnue",

        wind: "Vent",

        departure: "Départ",
        platform: "Voie",
        page: "Page",

        weatherError:
            "Les données météo n'ont pas pu être chargées.",

        transportError:
            "Les données des transports publics n'ont pas pu être chargées.",

        formSending:
            "Le message est en cours d'envoi...",

        formSuccess:
            "✅ Merci pour ton message !",

        formError:
            "❌ Le message n'a pas pu être envoyé."

    }

};



/* =========================
   AKTUELLE SPRACHE
========================= */

function getCurrentLanguage() {

    return localStorage.getItem("language") || "de";

}



/* =========================
   ÜBERSETZUNG HOLEN
========================= */

function getTranslation(key) {

    const language =
        getCurrentLanguage();


    if (
        contactTranslations[language] &&
        contactTranslations[language][key]
    ) {

        return contactTranslations[language][key];

    }


    return contactTranslations.de[key];

}



/* =========================
   ZEITFORMAT
========================= */

function getTimeLocale() {

    const language =
        getCurrentLanguage();


    if (language === "en") {
        return "en-GB";
    }


    if (language === "fr") {
        return "fr-CH";
    }


    return "de-CH";

}



/* =========================
   WETTERBESCHREIBUNG
========================= */

function getWeatherDescription(code) {

    if (code === 0) {
        return getTranslation("clear");
    }


    if (
        code === 1 ||
        code === 2 ||
        code === 3
    ) {

        return getTranslation("partlyCloudy");

    }


    if (
        code === 45 ||
        code === 48
    ) {

        return getTranslation("fog");

    }


    if (
        code >= 51 &&
        code <= 67
    ) {

        return getTranslation("rain");

    }


    if (
        code >= 71 &&
        code <= 77
    ) {

        return getTranslation("snow");

    }


    if (
        code >= 80 &&
        code <= 82
    ) {

        return getTranslation("showers");

    }


    if (code >= 95) {

        return getTranslation("thunderstorm");

    }


    return getTranslation("unknownWeather");

}



/* =========================
   WETTER ANZEIGEN
========================= */

function displayWeather(data) {

    currentWeatherData =
        data;


    const temperature =
        data.current.temperature_2m;


    const wind =
        data.current.wind_speed_10m;


    const weatherCode =
        data.current.weather_code;


    document
        .getElementById("weather-temperature")
        .textContent =
        temperature + " °C";


    document
        .getElementById("weather-description")
        .textContent =
        getWeatherDescription(weatherCode);


    document
        .getElementById("weather-wind")
        .textContent =
        getTranslation("wind") +
        ": " +
        wind +
        " km/h";

}



/* =========================
   WETTER LADEN
========================= */

async function loadWeather() {

    const cachedWeather =
        localStorage.getItem("weatherData");


    const cachedTimestamp =
        localStorage.getItem("weatherTimestamp");


    if (
        cachedWeather &&
        cachedTimestamp &&
        Date.now() - Number(cachedTimestamp)
            < WEATHER_CACHE_TIME
    ) {

        try {

            const data =
                JSON.parse(cachedWeather);


            displayWeather(data);


            return;

        } catch (error) {

            localStorage.removeItem(
                "weatherData"
            );

            localStorage.removeItem(
                "weatherTimestamp"
            );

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
                getTranslation("weatherError")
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

        document
            .getElementById(
                "weather-temperature"
            )
            .textContent =
            getTranslation("weatherError");


        document
            .getElementById(
                "weather-description"
            )
            .textContent = "";


        document
            .getElementById(
                "weather-wind"
            )
            .textContent = "";


        console.error(error);

    }

}



/* =========================
   ÖV-SEITE ANZEIGEN
========================= */

function displayTransportPage() {

    const transportContainer =
        document.getElementById(
            "transport-data"
        );


    transportContainer.innerHTML = "";


    const start =
        (currentPage - 1) *
        itemsPerPage;


    const end =
        start +
        itemsPerPage;


    const pageConnections =
        transportData.slice(
            start,
            end
        );


    pageConnections.forEach(
        connection => {

            const departure =
                new Date(
                    connection.stop.departure
                );


            const departureTime =
                departure.toLocaleTimeString(
                    getTimeLocale(),
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            const platform =
                connection.stop.platform ||
                "–";


            const item =
                document.createElement(
                    "div"
                );


            item.classList.add(
                "transport-item"
            );


            const title =
                document.createElement(
                    "div"
                );


            title.classList.add(
                "transport-title"
            );


            title.textContent =
                connection.category +
                " " +
                connection.number +
                " → " +
                connection.to;



            const details =
                document.createElement(
                    "div"
                );


            details.classList.add(
                "transport-details"
            );


            details.textContent =
                getTranslation(
                    "departure"
                ) +
                ": " +
                departureTime +
                " | " +
                getTranslation(
                    "platform"
                ) +
                ": " +
                platform;



            item.appendChild(
                title
            );


            item.appendChild(
                details
            );


            transportContainer.appendChild(
                item
            );

        }
    );



    const totalPages =
        Math.ceil(
            transportData.length /
            itemsPerPage
        );



    document
        .getElementById(
            "page-info"
        )
        .textContent =
        getTranslation("page") +
        " " +
        currentPage +
        " / " +
        totalPages;



    document
        .getElementById(
            "prev-page"
        )
        .disabled =
        currentPage === 1;



    document
        .getElementById(
            "next-page"
        )
        .disabled =
        currentPage === totalPages;

}



/* =========================
   ÖV LADEN
========================= */

async function loadTransport() {

    const cachedTransport =
        localStorage.getItem(
            "transportData"
        );


    const cachedTimestamp =
        localStorage.getItem(
            "transportTimestamp"
        );


    if (
        cachedTransport &&
        cachedTimestamp &&
        Date.now() - Number(cachedTimestamp)
            < TRANSPORT_CACHE_TIME
    ) {

        try {

            transportData =
                JSON.parse(
                    cachedTransport
                );


            currentPage = 1;


            displayTransportPage();


            return;

        } catch (error) {

            localStorage.removeItem(
                "transportData"
            );


            localStorage.removeItem(
                "transportTimestamp"
            );

        }

    }



    const transportURL =
        "https://transport.opendata.ch/v1/stationboard" +
        "?station=Thun" +
        "&limit=9";


    try {

        const response =
            await fetch(
                transportURL
            );


        if (!response.ok) {

            throw new Error(
                getTranslation(
                    "transportError"
                )
            );

        }


        const data =
            await response.json();


        transportData =
            data.stationboard;


        localStorage.setItem(
            "transportData",
            JSON.stringify(
                transportData
            )
        );


        localStorage.setItem(
            "transportTimestamp",
            Date.now().toString()
        );


        currentPage = 1;


        displayTransportPage();


    } catch (error) {

        document
            .getElementById(
                "transport-data"
            )
            .textContent =
            getTranslation(
                "transportError"
            );


        console.error(error);

    }

}



/* =========================
   PAGINATION ZURÜCK
========================= */

document
    .getElementById("prev-page")
    .addEventListener(
        "click",
        function () {

            if (currentPage > 1) {

                currentPage--;


                displayTransportPage();

            }

        }
    );



/* =========================
   PAGINATION WEITER
========================= */

document
    .getElementById("next-page")
    .addEventListener(
        "click",
        function () {

            const totalPages =
                Math.ceil(
                    transportData.length /
                    itemsPerPage
                );


            if (
                currentPage <
                totalPages
            ) {

                currentPage++;


                displayTransportPage();

            }

        }
    );



/* =========================
   SPRACHWECHSEL
========================= */

document.addEventListener(
    "languageChanged",
    function () {

        if (currentWeatherData) {

            displayWeather(
                currentWeatherData
            );

        }


        if (
            transportData.length > 0
        ) {

            displayTransportPage();

        }

    }
);



/* =========================
   KONTAKTFORMULAR SENDEN
========================= */

const contactForm =
    document.getElementById(
        "contact-form"
    );


const formStatus =
    document.getElementById(
        "form-status"
    );


const submitButton =
    contactForm.querySelector(
        'button[type="submit"]'
    );


contactForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        formStatus.textContent =
            getTranslation(
                "formSending"
            );


        submitButton.disabled =
            true;


        try {

            await emailjs.sendForm(

                "service_h1hj0tj",

                "template_u8ffwys",

                contactForm

            );


            formStatus.textContent =
                getTranslation(
                    "formSuccess"
                );


            contactForm.reset();


        } catch (error) {

            formStatus.textContent =
                getTranslation(
                    "formError"
                );


            console.error(
                "EmailJS Fehler:",
                error
            );


        } finally {

            submitButton.disabled =
                false;

        }

    }
);



/* =========================
   LIVE-DATEN LADEN
========================= */

async function loadLiveData() {

    await Promise.all([

        loadWeather(),

        loadTransport()

    ]);

}



/* =========================
   START
========================= */

loadLiveData();
