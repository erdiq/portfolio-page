const translations = {

    de: {

        pageTitleHome: "Mein Portfolio",

        profession: "Sachbearbeiter",

        location: "Thun, Schweiz",

        languagesLine1: "Albanisch / Deutsch /",
        languagesLine2: "Englisch / Französisch",

        email: "E-Mail",

        about: "Über mich",
        resume: "Werdegang",
        skills: "Kenntnisse",
        contact: "Kontakt",

        aboutTitle: "Über mich",

        aboutText:
            "Hallo, ich bin Erdi Qosi. Ich interessiere mich besonders für die Verbindung zwischen Wirtschaft und Informatik. Aktuell studiere ich berufsbegleitend Digital Business & AI an der Berner Fachhochschule. Neben meinem Studium sammle ich wertvolle Berufserfahrung und entwickle meine fachlichen sowie persönlichen Fähigkeiten kontinuierlich weiter.",

        activitiesTitle: "Meine Tätigkeiten",

        studyTitle: "Studium",

        studyText:
            "Digital Business & AI an der Berner Fachhochschule mit Vertiefung Projektmanagement.",

        jobTitle: "Beruf",

        jobText:
            "Kursadministration an der Palliativakademie Bern mit Fokus auf Planung und Organisation.",

        webTitle: "Web & IT",

        webText:
            "Erste Erfahrung mit HTML, CSS, JavaScript, Python und Vue.js.",

        aiTitle: "AI & Digitalisierung",

        aiText:
            "Interesse an künstlicher Intelligenz, digitalen Prozessen und innovativen Lösungen.",

        language: "Sprache:"

    },


    en: {

        pageTitleHome: "My Portfolio",

        profession: "Administrative Employee",

        location: "Thun, Switzerland",

        languagesLine1: "Albanian / German /",
        languagesLine2: "English / French",

        email: "Email",

        about: "About me",
        resume: "Resume",
        skills: "Skills",
        contact: "Contact",

        aboutTitle: "About me",

        aboutText:
            "Hello, I am Erdi Qosi. I am particularly interested in the connection between business and information technology. I am currently studying Digital Business & AI part-time at Bern University of Applied Sciences. Alongside my studies, I am gaining valuable professional experience and continuously developing my professional and personal skills.",

        activitiesTitle: "My Activities",

        studyTitle: "Studies",

        studyText:
            "Digital Business & AI at Bern University of Applied Sciences with a specialization in project management.",

        jobTitle: "Work",

        jobText:
            "Course administration at the Palliative Care Academy Bern with a focus on planning and organization.",

        webTitle: "Web & IT",

        webText:
            "Initial experience with HTML, CSS, JavaScript, Python and Vue.js.",

        aiTitle: "AI & Digitalization",

        aiText:
            "Interest in artificial intelligence, digital processes and innovative solutions.",

        language: "Language:"

    },


    fr: {

        pageTitleHome: "Mon Portfolio",

        profession: "Employé administratif",

        location: "Thoune, Suisse",

        languagesLine1: "Albanais / Allemand /",
        languagesLine2: "Anglais / Français",

        email: "E-mail",

        about: "À propos",
        resume: "Parcours",
        skills: "Compétences",
        contact: "Contact",

        aboutTitle: "À propos",

        aboutText:
            "Bonjour, je m'appelle Erdi Qosi. Je m'intéresse particulièrement au lien entre l'économie et l'informatique. Actuellement, j'étudie Digital Business & AI à temps partiel à la Haute école spécialisée bernoise. En parallèle de mes études, j'acquiers une expérience professionnelle précieuse et je développe continuellement mes compétences professionnelles et personnelles.",

        activitiesTitle: "Mes activités",

        studyTitle: "Études",

        studyText:
            "Digital Business & AI à la Haute école spécialisée bernoise avec une spécialisation en gestion de projet.",

        jobTitle: "Travail",

        jobText:
            "Administration des cours à la Palliativakademie Bern avec un accent sur la planification et l'organisation.",

        webTitle: "Web & IT",

        webText:
            "Premières expériences avec HTML, CSS, JavaScript, Python et Vue.js.",

        aiTitle: "IA & Digitalisation",

        aiText:
            "Intérêt pour l'intelligence artificielle, les processus numériques et les solutions innovantes.",

        language: "Langue :"

    }

};



function changeLanguage(language) {

    const elements =
        document.querySelectorAll("[data-i18n]");


    elements.forEach(element => {

        const key =
            element.getAttribute("data-i18n");


        if (
            translations[language] &&
            translations[language][key]
        ) {

            element.textContent =
                translations[language][key];

        }

    });


    document.documentElement.lang =
        language;


    localStorage.setItem(
        "language",
        language
    );


    document
        .querySelectorAll(".language-button")
        .forEach(button => {

            button.classList.remove("active");


            if (
                button.getAttribute("data-lang") ===
                language
            ) {

                button.classList.add("active");

            }

        });

}



document
    .querySelectorAll(".language-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const language =
                    this.getAttribute("data-lang");

                changeLanguage(language);

            }
        );

    });



const savedLanguage =
    localStorage.getItem("language") || "de";


changeLanguage(savedLanguage);
