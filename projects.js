/* =========================
   PROJEKTDATEN
========================= */

const projects = [

    {
        id: "looply",

        title: "Looply",

        category: "Web Application",

        description:
            "Looply ist ein digitales Projekt, das im Rahmen meiner Ausbildung entwickelt wurde.",

        details:
            "Looply ist eine Webanwendung, bei der der Fokus auf einer modernen und benutzerfreundlichen digitalen Lösung liegt. Im Projekt wurden verschiedene Bereiche der Webentwicklung miteinander kombiniert und praktisch umgesetzt.",

        image:
            "images/looply.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],

        link:
            "https://alphonsusziyam.github.io/portfolio-page/projects/looply"
    },


    {
        id: "aquacycle",

        title: "AquaCycle",

        category: "Smart City / Umweltdaten",

        description:
            "AquaCycle ist ein intelligentes Regenwasser-Bewässerungssystem für Fussballplätze. Die Lösung verbindet Regenwassernutzung, Sensorik, Wetterdaten und digitale Steuerung, um Trinkwasserverbrauch und Betriebskosten zu reduzieren.",

        details:
            "AquaCycle nutzt Regenwasser für die Bewässerung von Fussballplätzen. Sensoren und Wetterdaten unterstützen dabei eine bedarfsgerechte Bewässerung. Über eine digitale Oberfläche können unter anderem Tankfüllstand, Steuerung und Statistiken dargestellt werden.",

        image:
            "images/aquacycle.png",

        technologies: [
            "Figma",
            "IoT",
            "Sensorik",
            "Wetterdaten"
        ],

        link:
            "https://showroom-bcs.digisus-lab.ch/aqua-cycle-jeder-tropfen-zahlt-wir-zahlen-mit/"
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
   PROJEKTKARTEN ERSTELLEN
========================= */

function displayProjects() {

    projectsGrid.innerHTML =
        "";


    projects.forEach(
        project => {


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
                project.category;



            /* BESCHREIBUNG */

            const description =
                document.createElement(
                    "p"
                );


            description.classList.add(
                "project-description"
            );


            description.textContent =
                project.description;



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


            project.technologies.forEach(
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
                "Mehr erfahren →";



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



    /* BILD */

    modalProjectImage.src =
        selectedProject.image;


    modalProjectImage.alt =
        selectedProject.title;



    /* KATEGORIE */

    modalProjectCategory.textContent =
        selectedProject.category;



    /* TITEL */

    modalProjectTitle.textContent =
        selectedProject.title;



    /* BESCHREIBUNG */

    modalProjectDescription.textContent =
        selectedProject.description;



    /* DETAILS */

    modalProjectDetails.textContent =
        selectedProject.details;



    /* =========================
       TECHNOLOGIEN
    ========================= */

    modalProjectTechnologies.innerHTML =
        "";


    selectedProject.technologies.forEach(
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


    /* Hintergrund nicht scrollen */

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
   START
========================= */

displayProjects();
