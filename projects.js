/* =========================
   PROJEKTDATEN
========================= */

const projects = [

    {
        id: "looply",

        title: "Looply",

        category: "Web Application",

        description:
            "Looply ist ein digitales Projekt, das ich im Rahmen meiner Ausbildung entwickelt habe.",

        image:
            "images/looply.png",

        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ]
    },


    {
        id: "aquacycle",

        title: "AquaCycle",

        category: "Smart City / Umweltdaten",

        description:
            "AquaCycle ist ein intelligentes Regenwasser-Bewässerungssystem für Fussballplätze. Die Lösung verbindet Regenwassernutzung, Sensorik, Wetterdaten und digitale Steuerung, um Trinkwasserverbrauch und Betriebskosten zu reduzieren.",

        image:
            "images/aquacycle.png",

        technologies: [
            "Figma",
            "IoT",
            "Sensorik",
            "Wetterdaten"
        ]
    }

];



/* =========================
   PROJEKT GRID HOLEN
========================= */

const projectsGrid =
    document.getElementById(
        "projects-grid"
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
               ELEMENTE ZUSAMMENSETZEN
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


    /*
        Im nächsten Schritt wird hier
        das Detailfenster geöffnet.
    */

    console.log(
        "Projekt geöffnet:",
        selectedProject.title
    );

}



/* =========================
   START
========================= */

displayProjects();
