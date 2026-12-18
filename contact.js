let transportData = [];
let currentPage = 1;
let currentWeatherData = null;

const itemsPerPage = 5;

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
            "❌ Die Nachricht konnte nicht gesendet werden.",

        chartTitle:
            "Temperatur – nächste 12 Stunden",

        chartLoading:
            "Diagramm wird geladen...",

        chartError:
            "Temperaturdiagramm konnte nicht geladen werden.",

        chartTemperature:
            "Temperatur",

        chartTime:
            "Uhr"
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
            "❌ The message could not be sent.",

        chartTitle:
            "Temperature – next 12 hours",

        chartLoading:
            "Chart is loading...",

        chartError:
            "Temperature chart could not be loaded.",

        chartTemperature:
            "Temperature",

        chartTime:
            "h"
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
            "❌ Le message n'a pas pu être envoyé.",

        chartTitle:
            "Température – prochaines 12 heures",

        chartLoading:
            "Chargement du graphique...",

        chartError:
            "Le graphique des températures n'a pas pu être chargé.",

        chartTemperature:
            "Température",

        chartTime:
            "h"
    }

};


/* =========================
   SPRACHE
========================= */

function getCurrentLanguage() {

    return localStorage.getItem("language") || "de";

}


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
        code >= 1 &&
        code <= 3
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
        .getElementById(
            "weather-temperature"
        )
        .textContent =
        temperature +
        " °C";


    document
        .getElementById(
            "weather-description"
        )
        .textContent =
        getWeatherDescription(
            weatherCode
        );


    document
        .getElementById(
            "weather-wind"
        )
        .textContent =
        getTranslation("wind") +
        ": " +
        wind +
        " km/h";


    displayTemperatureChart(
        data
    );

}


/* =========================
   STUNDENDATEN PRÜFEN
========================= */

function hasHourlyForecast(data) {

    return Boolean(

        data &&

        data.hourly &&

        Array.isArray(
            data.hourly.time
        ) &&

        Array.isArray(
            data.hourly.temperature_2m
        ) &&

        data.hourly.time.length >= 12 &&

        data.hourly.temperature_2m.length >= 12

    );

}


/* =========================
   D3 TEMPERATURDIAGRAMM
========================= */

function displayTemperatureChart(data) {

    const chartContainer =
        document.getElementById(
            "temperature-chart"
        );


    const chartStatus =
        document.getElementById(
            "temperature-chart-status"
        );


    const chartTitle =
        document.getElementById(
            "temperature-chart-title"
        );


    const tooltip =
        document.getElementById(
            "temperature-tooltip"
        );


    if (
        !chartContainer ||
        !chartStatus ||
        !chartTitle
    ) {

        return;

    }


    chartTitle.textContent =
        getTranslation(
            "chartTitle"
        );


    chartStatus.textContent =
        getTranslation(
            "chartLoading"
        );


    chartContainer.innerHTML =
        "";


    if (
        typeof d3 === "undefined" ||
        !hasHourlyForecast(data)
    ) {

        chartStatus.textContent =
            getTranslation(
                "chartError"
            );


        return;

    }


    /*
        Die nächsten 12 Stunden
        aus den Open-Meteo-Daten.
    */

    const chartData =
        data.hourly.time
            .slice(
                0,
                12
            )
            .map(
                (time, index) => {

                    return {

                        time:
                            time,

                        label:
                            time.slice(
                                11,
                                16
                            ),

                        temperature:
                            Number(
                                data.hourly
                                    .temperature_2m[index]
                            )

                    };

                }
            )
            .filter(
                item =>
                    Number.isFinite(
                        item.temperature
                    )
            );


    if (
        chartData.length === 0
    ) {

        chartStatus.textContent =
            getTranslation(
                "chartError"
            );


        return;

    }


    chartStatus.textContent =
        "";


    /*
        Interne SVG-Grösse.
        Durch viewBox ist das
        Diagramm responsiv.
    */

    const width =
        520;


    const height =
        270;


    const margin = {

        top:
            20,

        right:
            20,

        bottom:
            45,

        left:
            55

    };


    const svg =
        d3
            .select(
                chartContainer
            )
            .append(
                "svg"
            )
            .attr(
                "viewBox",
                `0 0 ${width} ${height}`
            )
            .attr(
                "preserveAspectRatio",
                "xMidYMid meet"
            )
            .attr(
                "role",
                "img"
            )
            .attr(
                "aria-label",
                getTranslation(
                    "chartTitle"
                )
            );


    /* =========================
       X-ACHSE
    ========================= */

    const x =
        d3
            .scalePoint()
            .domain(

                chartData.map(
                    item =>
                        item.label
                )

            )
            .range([

                margin.left,

                width -
                margin.right

            ])
            .padding(
                0.3
            );


    /* =========================
       Y-ACHSE
    ========================= */

    const minTemperature =
        d3.min(

            chartData,

            item =>
                item.temperature

        );


    const maxTemperature =
        d3.max(

            chartData,

            item =>
                item.temperature

        );


    const y =
        d3
            .scaleLinear()
            .domain([

                Math.floor(
                    minTemperature -
                    1
                ),

                Math.ceil(
                    maxTemperature +
                    1
                )

            ])
            .nice()
            .range([

                height -
                margin.bottom,

                margin.top

            ]);


    /* =========================
       HINTERGRUNDLINIEN
    ========================= */

    svg
        .append(
            "g"
        )
        .attr(
            "class",
            "temperature-grid"
        )
        .attr(
            "transform",
            `translate(${margin.left},0)`
        )
        .call(

            d3
                .axisLeft(
                    y
                )
                .ticks(
                    5
                )
                .tickSize(

                    -(
                        width -
                        margin.left -
                        margin.right
                    )

                )
                .tickFormat(
                    ""
                )

        )
        .call(

            grid =>

                grid
                    .select(
                        ".domain"
                    )
                    .remove()

        );


    /* =========================
       X-ACHSEN-BESCHRIFTUNG
    ========================= */

    const visibleLabels =
        chartData
            .filter(

                (
                    item,
                    index
                ) =>

                    index %
                    2 ===
                    0

            )
            .map(

                item =>
                    item.label

            );


    svg
        .append(
            "g"
        )
        .attr(
            "class",
            "temperature-axis"
        )
        .attr(
            "transform",
            `translate(0,${height - margin.bottom})`
        )
        .call(

            d3
                .axisBottom(
                    x
                )
                .tickValues(
                    visibleLabels
                )

        );


    /* =========================
       Y-ACHSEN-BESCHRIFTUNG
    ========================= */

    svg
        .append(
            "g"
        )
        .attr(
            "class",
            "temperature-axis"
        )
        .attr(
            "transform",
            `translate(${margin.left},0)`
        )
        .call(

            d3
                .axisLeft(
                    y
                )
                .ticks(
                    5
                )
                .tickFormat(

                    value =>
                        value +
                        " °C"

                )

        );


    /* =========================
       FARBVERLAUF
    ========================= */

    const gradient =
        svg
            .append(
                "defs"
            )
            .append(
                "linearGradient"
            )
            .attr(
                "id",
                "temperature-area-gradient"
            )
            .attr(
                "x1",
                "0%"
            )
            .attr(
                "y1",
                "0%"
            )
            .attr(
                "x2",
                "0%"
            )
            .attr(
                "y2",
                "100%"
            );


    gradient
        .append(
            "stop"
        )
        .attr(
            "offset",
            "0%"
        )
        .attr(
            "stop-color",
            "#7c9cff"
        )
        .attr(
            "stop-opacity",
            0.35
        );


    gradient
        .append(
            "stop"
        )
        .attr(
            "offset",
            "100%"
        )
        .attr(
            "stop-color",
            "#7c9cff"
        )
        .attr(
            "stop-opacity",
            0.02
        );


    /* =========================
       FLÄCHE UNTER DER LINIE
    ========================= */

    const area =
        d3
            .area()
            .x(

                item =>
                    x(
                        item.label
                    )

            )
            .y0(

                height -
                margin.bottom

            )
            .y1(

                item =>
                    y(
                        item.temperature
                    )

            )
            .curve(
                d3.curveMonotoneX
            );


    svg
        .append(
            "path"
        )
        .datum(
            chartData
        )
        .attr(
            "class",
            "temperature-area"
        )
        .attr(
            "fill",
            "url(#temperature-area-gradient)"
        )
        .attr(
            "d",
            area
        );


    /* =========================
       TEMPERATURLINIE
    ========================= */

    const line =
        d3
            .line()
            .x(

                item =>
                    x(
                        item.label
                    )

            )
            .y(

                item =>
                    y(
                        item.temperature
                    )

            )
            .curve(
                d3.curveMonotoneX
            );


    const path =
        svg
            .append(
                "path"
            )
            .datum(
                chartData
            )
            .attr(
                "class",
                "temperature-line"
            )
            .attr(
                "fill",
                "none"
            )
            .attr(
                "stroke",
                "#7c9cff"
            )
            .attr(
                "stroke-width",
                3
            )
            .attr(
                "stroke-linecap",
                "round"
            )
            .attr(
                "stroke-linejoin",
                "round"
            )
            .attr(
                "d",
                line
            );


    /* =========================
       ANIMATION
    ========================= */

    const totalLength =
        path
            .node()
            .getTotalLength();


    path
        .attr(
            "stroke-dasharray",
            `${totalLength} ${totalLength}`
        )
        .attr(
            "stroke-dashoffset",
            totalLength
        )
        .transition()
        .duration(
            900
        )
        .attr(
            "stroke-dashoffset",
            0
        );


    /* =========================
       TOOLTIP VORBEREITEN
    ========================= */

    const chartSection =
        chartContainer.closest(
            ".temperature-chart-section"
        );


    if (
        chartSection
    ) {

        chartSection.style.position =
            "relative";

    }


    if (
        tooltip
    ) {

        tooltip.style.position =
            "absolute";

        tooltip.style.display =
            "none";

        tooltip.style.pointerEvents =
            "none";

    }


    /* =========================
       SICHTBARE PUNKTE
    ========================= */

    svg
        .selectAll(
            ".temperature-point"
        )
        .data(
            chartData
        )
        .enter()
        .append(
            "circle"
        )
        .attr(
            "class",
            "temperature-point"
        )
        .attr(

            "cx",

            item =>
                x(
                    item.label
                )

        )
        .attr(

            "cy",

            item =>
                y(
                    item.temperature
                )

        )
        .attr(
            "r",
            5
        )
        .attr(
            "fill",
            "#7c9cff"
        )
        .attr(
            "stroke",
            "#ffffff"
        )
        .attr(
            "stroke-width",
            2
        )
        .style(
            "opacity",
            0
        )
        .transition()
        .delay(

            (
                item,
                index
            ) =>
                index *
                60

        )
        .duration(
            300
        )
        .style(
            "opacity",
            1
        );


    /* =========================
       HOVER-BEREICHE
    ========================= */

    svg
        .selectAll(
            ".temperature-hover-point"
        )
        .data(
            chartData
        )
        .enter()
        .append(
            "circle"
        )
        .attr(
            "class",
            "temperature-hover-point"
        )
        .attr(

            "cx",

            item =>
                x(
                    item.label
                )

        )
        .attr(

            "cy",

            item =>
                y(
                    item.temperature
                )

        )
        .attr(
            "r",
            14
        )
        .attr(
            "fill",
            "transparent"
        )
        .style(
            "cursor",
            "pointer"
        )
        .on(

            "mouseenter",

            function (
                event,
                item
            ) {

                showTemperatureTooltip(

                    event,

                    item,

                    chartContainer,

                    chartSection,

                    tooltip

                );

            }

        )
        .on(

            "mousemove",

            function (
                event,
                item
            ) {

                showTemperatureTooltip(

                    event,

                    item,

                    chartContainer,

                    chartSection,

                    tooltip

                );

            }

        )
        .on(

            "mouseleave",

            function () {

                if (
                    tooltip
                ) {

                    tooltip.style.display =
                        "none";

                }

            }

        );

}


/* =========================
   D3 TOOLTIP
========================= */

function showTemperatureTooltip(
    event,
    item,
    chartContainer,
    chartSection,
    tooltip
) {

    if (
        !tooltip
    ) {

        return;

    }


    const chartBox =
        chartContainer
            .getBoundingClientRect();


    const sectionBox =
        chartSection

            ? chartSection
                .getBoundingClientRect()

            : chartBox;


    const pointer =
        d3.pointer(

            event,

            chartContainer

        );


    const timeText =
        item.label +
        " " +
        getTranslation(
            "chartTime"
        );


    tooltip.innerHTML =

        "<strong>" +

        timeText +

        "</strong><br>" +

        getTranslation(
            "chartTemperature"
        ) +

        ": " +

        item.temperature +

        " °C";


    tooltip.style.display =
        "block";


    tooltip.style.left =

        (
            pointer[0] +

            chartBox.left -

            sectionBox.left +

            12
        ) +

        "px";


    tooltip.style.top =

        (
            pointer[1] +

            chartBox.top -

            sectionBox.top -

            20
        ) +

        "px";

}


/* =========================
   WETTER LADEN
========================= */

async function loadWeather() {

    const cachedWeather =
        localStorage.getItem(
            "weatherData"
        );


    const cachedTimestamp =
        localStorage.getItem(
            "weatherTimestamp"
        );


    if (
        cachedWeather &&
        cachedTimestamp &&
        Date.now() -
        Number(
            cachedTimestamp
        ) <
        WEATHER_CACHE_TIME
    ) {

        try {

            const data =
                JSON.parse(
                    cachedWeather
                );


            /*
                Alter Cache ohne
                Stundendaten wird
                automatisch verworfen.
            */

            if (
                hasHourlyForecast(
                    data
                )
            ) {

                displayWeather(
                    data
                );


                return;

            }


            localStorage.removeItem(
                "weatherData"
            );


            localStorage.removeItem(
                "weatherTimestamp"
            );


        } catch (
            error
        ) {

            localStorage.removeItem(
                "weatherData"
            );


            localStorage.removeItem(
                "weatherTimestamp"
            );

        }

    }


    /*
        AKTUELLES WETTER
        +
        12-STUNDEN-PROGNOSE
    */

    const weatherURL =

        "https://api.open-meteo.com/v1/forecast" +

        "?latitude=46.758" +

        "&longitude=7.628" +

        "&current=temperature_2m,weather_code,wind_speed_10m" +

        "&hourly=temperature_2m" +

        "&forecast_hours=12" +

        "&timezone=Europe%2FZurich";


    try {

        const response =
            await fetch(
                weatherURL
            );


        if (
            !response.ok
        ) {

            throw new Error(
                getTranslation(
                    "weatherError"
                )
            );

        }


        const data =
            await response.json();


        localStorage.setItem(

            "weatherData",

            JSON.stringify(
                data
            )

        );


        localStorage.setItem(

            "weatherTimestamp",

            Date.now()
                .toString()

        );


        displayWeather(
            data
        );


    } catch (
        error
    ) {

        document
            .getElementById(
                "weather-temperature"
            )
            .textContent =
            getTranslation(
                "weatherError"
            );


        document
            .getElementById(
                "weather-description"
            )
            .textContent =
            "";


        document
            .getElementById(
                "weather-wind"
            )
            .textContent =
            "";


        const chartStatus =
            document.getElementById(
                "temperature-chart-status"
            );


        if (
            chartStatus
        ) {

            chartStatus.textContent =
                getTranslation(
                    "chartError"
                );

        }


        console.error(
            error
        );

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


    transportContainer.innerHTML =
        "";


    const start =

        (
            currentPage -
            1
        ) *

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
                        hour:
                            "2-digit",

                        minute:
                            "2-digit"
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
        Math.max(

            1,

            Math.ceil(

                transportData.length /

                itemsPerPage

            )

        );


    document
        .getElementById(
            "page-info"
        )
        .textContent =

        getTranslation(
            "page"
        ) +

        " " +

        currentPage +

        " / " +

        totalPages;


    document
        .getElementById(
            "prev-page"
        )
        .disabled =

        currentPage ===
        1;


    document
        .getElementById(
            "next-page"
        )
        .disabled =

        currentPage ===
        totalPages;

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
        Date.now() -
        Number(
            cachedTimestamp
        ) <
        TRANSPORT_CACHE_TIME
    ) {

        try {

            transportData =
                JSON.parse(
                    cachedTransport
                );


            currentPage =
                1;


            displayTransportPage();


            return;


        } catch (
            error
        ) {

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

        "&limit=15";


    try {

        const response =
            await fetch(
                transportURL
            );


        if (
            !response.ok
        ) {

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

            Date.now()
                .toString()

        );


        currentPage =
            1;


        displayTransportPage();


    } catch (
        error
    ) {

        document
            .getElementById(
                "transport-data"
            )
            .textContent =

            getTranslation(
                "transportError"
            );


        console.error(
            error
        );

    }

}


/* =========================
   PAGINATION ZURÜCK
========================= */

document
    .getElementById(
        "prev-page"
    )
    .addEventListener(

        "click",

        function () {

            if (
                currentPage >
                1
            ) {

                currentPage--;


                displayTransportPage();

            }

        }

    );


/* =========================
   PAGINATION WEITER
========================= */

document
    .getElementById(
        "next-page"
    )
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

        /*
            Wetter und Diagramm
            neu anzeigen,
            aber KEINE neue API-Abfrage.
        */

        if (
            currentWeatherData
        ) {

            displayWeather(
                currentWeatherData
            );

        }


        /*
            ÖV neu anzeigen,
            aber KEINE neue API-Abfrage.
        */

        if (
            transportData.length >
            0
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

    async function (
        event
    ) {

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


        } catch (
            error
        ) {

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
