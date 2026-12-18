/* =========================
   PROJEKTDATEN
========================= */

const projects = [

    {
        id: "looply",

        title: "Looply",

        image:
            "images/looply.png",

        link:
            "https://online-secondhand-7b02fb.pages.ti.bfh.ch/docs/",

        technologies: {
            de: [
                "HTML",
                "CSS",
                "JavaScript"
            ],

            en: [
                "HTML",
                "CSS",
                "JavaScript"
            ],

            fr: [
                "HTML",
                "CSS",
                "JavaScript"
            ]
        },

        translations: {

            de: {

                category:
                    "Web Application",

                description:
                    "Looply ist ein digitales Projekt, das im Rahmen meiner Ausbildung entwickelt wurde.",

                details:
                    "Looply ist eine Webanwendung mit Fokus auf einer modernen und benutzerfreundlichen digitalen Lösung. Im Projekt wurden verschiedene Bereiche der Webentwicklung miteinander kombiniert und praktisch umgesetzt."

            },


            en: {

                category:
                    "Web Application",

                description:
                    "Looply is a digital project that was developed as part of my education.",

                details:
                    "Looply is a web application focused on providing a modern and user-friendly digital solution. The project combines different areas of web development and applies them in practice."

            },


            fr: {

                category:
                    "Application Web",

                description:
                    "Looply est un projet numérique développé dans le cadre de ma formation.",

                details:
                    "Looply est une application web axée sur une solution numérique moderne et facile à utiliser. Le projet combine différents domaines du développement web et les met en pratique."

            }

        }

    },


    {
        id: "aquacycle",

        title: "AquaCycle",

        image:
            "images/aquacycle.png",

        link:
            "https://showroom-bcs.digisus-lab.ch/aqua-cycle-jeder-tropfen-zahlt-wir-zahlen-mit/",

        technologies: {

            de: [
                "Figma",
                "IoT",
                "Sensorik",
                "Wetterdaten"
            ],

            en: [
                "Figma",
                "IoT",
                "Sensors",
                "Weather Data"
            ],

            fr: [
                "Figma",
                "IoT",
                "Capteurs",
                "Données météo"
            ]

        },

        translations: {

            de: {

                category:
                    "Smart City / Umweltdaten",

                description:
                    "AquaCycle ist ein intelligentes Regenwasser-Bewässerungssystem für Fussballplätze. Die Lösung verbindet Regenwassernutzung, Sensorik, Wetterdaten und digitale Steuerung, um Trinkwasserverbrauch und Betriebskosten zu reduzieren.",

                details:
                    "AquaCycle nutzt Regenwasser für die Bewässerung von Fussballplätzen. Sensoren und Wetterdaten unterstützen dabei eine bedarfsgerechte Bewässerung. Über eine digitale Oberfläche können unter anderem Tankfüllstand, Steuerung und Statistiken dargestellt werden."

            },


            en: {

                category:
                    "Smart City / Environmental Data",

                description:
                    "AquaCycle is an intelligent rainwater irrigation system for football pitches. The solution combines rainwater usage, sensors, weather data and digital control to reduce drinking water consumption and operating costs.",

                details:
                    "AquaCycle uses rainwater to irrigate football pitches. Sensors and weather data support irrigation according to actual needs. A digital interface can display information such as the tank level, controls and statistics."

            },


            fr: {

                category:
                    "Smart City / Données environnementales",

                description:
                    "AquaCycle est un système intelligent d'irrigation à l'eau de pluie pour les terrains de football. La solution combine l'utilisation de l'eau de pluie, des capteurs, des données météorologiques et une commande numérique.",

                details:
                    "AquaCycle utilise l'eau de pluie pour irriguer les terrains de football. Les capteurs et les données météorologiques permettent une irrigation adaptée aux besoins. Une interface numérique permet notamment d'afficher le niveau du réservoir, les commandes et les statistiques."

            }

        }

    }

];



/* =========================
   HTML-ELEMENTE
========================= */

const projectsGrid =
    document.getElementById(
        "projects-grid"
    );


const projectModal =
    document.getElementById(
        "project-modal"
    );


const projectModalClose =
    document.getElementById(
        "project-modal-close"
    );


const modalProjectImage =
    document.getElementById(
        "modal-project-image"
    );


const modalProjectCategory =
    document.getElementById(
        "modal-project-category"
    );


const modalProjectTitle =
    document.getElementById(
        "modal-project-title"
    );


const modalProjectDescription =
    document.getElementById(
        "modal-project-description"
    );


const modalProjectTechnologies =
    document.getElementById(
        "modal-project-technologies"
    );


const modalProjectDetails =
    document.getElementById(
        "modal-project-details"
    );


const modalProjectLink =
    document.getElementById(
        "modal-project-link"
    );



/* =========================
   AKTUELLE SPRACHE
========================= */

function getCurrentLanguage() {

    return localStorage.getItem(
        "language"
    ) || "de";

}



/* =========================
   MEHR ERFAHREN
========================= */

function getMoreText() {

    const language =
        getCurrentLanguage();


    if (language === "en") {

        return "Learn more →";

    }


    if (language === "fr") {

        return "En savoir plus →";

    }


    return "Mehr erfahren →";

}



/* =========================
   PROJEKTKARTEN ERSTELLEN
========================= */

function displayProjects() {

    projectsGrid.innerHTML =
        "";


    const language =
        getCurrentLanguage();


    projects.forEach(
        project => {


            const projectText =
                project.translations[language] ||
                project.translations.de;


            const projectTechnologies =
                project.technologies[language] ||
                project.technologies.de;



            /* =========================
               KARTE
            ========================= */

            const card =
                document.createElement(
                    "article"
                );


            card.classList.add(
                "project-card"
            );


            card.dataset.projectId =
                project.id;



            /* =========================
               BILD
            ========================= */

            const imageContainer =
                document.createElement(
                    "div"
                );


            imageContainer.classList.add(
                "project-image"
            );


            const image =
                document.createElement(
                    "img"
                );


            image.src =
                project.image;


            image.alt =
                project.title;


            imageContainer.appendChild(
                image
            );



            /* =========================
               INHALT
            ========================= */

            const content =
                document.createElement(
                    "div"
                );


            content.classList.add(
                "project-content"
            );



            /* TITEL */

            const title =
                document.createElement(
                    "h3"
                );


            title.textContent =
                project.title;



            /* KATEGORIE */

            const category =
                document.createElement(
                    "p"
                );


            category.classList.add(
                "project-category"
            );


            category.textContent =
                projectText.category;



            /* BESCHREIBUNG */

            const description =
                document.createElement(
                    "p"
                );


            description.classList.add(
                "project-description"
            );


            description.textContent =
                projectText.description;



            /* =========================
               TECHNOLOGIEN
            ========================= */

            const technologies =
                document.createElement(
                    "div"
                );


            technologies.classList.add(
                "project-technologies"
            );


            projectTechnologies.forEach(
                technology => {


                    const tech =
                        document.createElement(
                            "span"
                        );


                    tech.classList.add(
                        "project-tech"
                    );


                    tech.textContent =
                        technology;


                    technologies.appendChild(
                        tech
                    );

                }
            );



            /* =========================
               MEHR ERFAHREN
            ========================= */

            const openText =
                document.createElement(
                    "p"
                );


            openText.classList.add(
                "project-open"
            );


            openText.textContent =
                getMoreText();



            /* =========================
               KARTE ZUSAMMENSETZEN
            ========================= */

            content.appendChild(
                title
            );


            content.appendChild(
                category
            );


            content.appendChild(
                description
            );


            content.appendChild(
                technologies
            );


            content.appendChild(
                openText
            );


            card.appendChild(
                imageContainer
            );


            card.appendChild(
                content
            );


            projectsGrid.appendChild(
                card
            );



            /* =========================
               KLICK AUF PROJEKT
            ========================= */

            card.addEventListener(
                "click",
                function () {

                    openProject(
                        project.id
                    );

                }
            );

        }
    );

}



/* =========================
   AKTIVES PROJEKT
========================= */

let activeProjectId =
    null;



/* =========================
   PROJEKT ÖFFNEN
========================= */

function openProject(projectId) {

    const selectedProject =
        projects.find(
            project =>
                project.id ===
                projectId
        );


    if (!selectedProject) {

        return;

    }


    activeProjectId =
        projectId;


    const language =
        getCurrentLanguage();


    const projectText =
        selectedProject.translations[language] ||
        selectedProject.translations.de;


    const projectTechnologies =
        selectedProject.technologies[language] ||
        selectedProject.technologies.de;



    /* =========================
       BILD
    ========================= */

    modalProjectImage.src =
        selectedProject.image;


    modalProjectImage.alt =
        selectedProject.title;



    /* =========================
       KATEGORIE
    ========================= */

    modalProjectCategory.textContent =
        projectText.category;



    /* =========================
       TITEL
    ========================= */

    modalProjectTitle.textContent =
        selectedProject.title;



    /* =========================
       BESCHREIBUNG
    ========================= */

    modalProjectDescription.textContent =
        projectText.description;



    /* =========================
       DETAILS
    ========================= */

    modalProjectDetails.textContent =
        projectText.details;



    /* =========================
       TECHNOLOGIEN
    ========================= */

    modalProjectTechnologies.innerHTML =
        "";


    projectTechnologies.forEach(
        technology => {


            const tech =
                document.createElement(
                    "span"
                );


            tech.classList.add(
                "project-tech"
            );


            tech.textContent =
                technology;


            modalProjectTechnologies.appendChild(
                tech
            );

        }
    );



    /* =========================
       LINK
    ========================= */

    modalProjectLink.href =
        selectedProject.link;



    /* =========================
       POPUP ANZEIGEN
    ========================= */

    projectModal.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";

}



/* =========================
   PROJEKT SCHLIESSEN
========================= */

function closeProject() {

    projectModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";


    activeProjectId =
        null;

}



/* =========================
   X BUTTON
========================= */

projectModalClose.addEventListener(
    "click",
    function () {

        closeProject();

    }
);



/* =========================
   KLICK AUSSERHALB
========================= */

projectModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target ===
            projectModal
        ) {

            closeProject();

        }

    }
);



/* =========================
   ESC TASTE
========================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            projectModal.classList.contains(
                "active"
            )
        ) {

            closeProject();

        }

    }
);



/* =========================
   SPRACHWECHSEL
========================= */

document.addEventListener(
    "languageChanged",
    function () {


        /* Projektkarten übersetzen */

        displayProjects();



        /*
            Falls ein Popup geöffnet ist,
            wird auch dieses übersetzt.
        */

        if (
            activeProjectId &&
            projectModal.classList.contains(
                "active"
            )
        ) {

            openProject(
                activeProjectId
            );

        }

    }
);



/* =========================
   START
========================= */

displayProjects();
