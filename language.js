const translations = {

    de: {
        language: "Sprache:",
        about: "Über mich",
        resume: "Werdegang",
        skills: "Kenntnisse",
        contact: "Kontakt"
    },

    en: {
        language: "Language:",
        about: "About me",
        resume: "Resume",
        skills: "Skills",
        contact: "Contact"
    },

    fr: {
        language: "Langue :",
        about: "À propos",
        resume: "Parcours",
        skills: "Compétences",
        contact: "Contact"
    }

};


function changeLanguage(language) {

    const elements =
        document.querySelectorAll("[data-i18n]");


    elements.forEach(element => {

        const key =
            element.getAttribute("data-i18n");

        if (translations[language][key]) {

            element.textContent =
                translations[language][key];

        }

    });


    localStorage.setItem(
        "language",
        language
    );


    document
        .querySelectorAll(".language-button")
        .forEach(button => {

            button.classList.remove("active");

            if (
                button.getAttribute("data-lang") === language
            ) {

                button.classList.add("active");

            }

        });

}


document
    .querySelectorAll(".language-button")
    .forEach(button => {

        button.addEventListener("click", function () {

            const language =
                this.getAttribute("data-lang");

            changeLanguage(language);

        });

    });


const savedLanguage =
    localStorage.getItem("language") || "de";


changeLanguage(savedLanguage);
