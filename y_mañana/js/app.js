const unlockText = document.getElementById("unlockText");

function initializeUnlock() {

    unlockText.addEventListener("click", () => {

        if (unlockText.classList.contains("ready")) {

            openQuestion();

        }

    });

}

initializeUnlock();