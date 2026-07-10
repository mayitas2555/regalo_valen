const sceneCountdown = document.getElementById("sceneCountdown");
const sceneQuestion1 = document.getElementById("sceneQuestion1");
const sceneQuestion2 = document.getElementById("sceneQuestion2");

const continueButton = document.getElementById("continueButton");
const answerInput = document.getElementById("answerInput");

const sceneLetter = document.getElementById("sceneLetter");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const poemContainer = document.getElementById("poemContainer");


const readLetter = document.getElementById("readLetter");

readLetter.addEventListener("click", () => {

    readLetter.classList.add("hidden");

    poemContainer.classList.remove("hidden");

    backgroundMusic.play();

    showNextStanza();

});

const backgroundMusic = document.getElementById("backgroundMusic");

const poem = [

`Y ya pasaron 4 meses Valentina, 4 increíbles meses contigo, de hacerme a mi el hombre mas feliz del mundo, de hacer cada día algo mas bonito, por darme una razon mas para levantarme de mi cama y un suspiro tierno al irme a dormir, eres motivación en mi vida a ser mejor, a quererme mas a mi mismo, todo lo que siento por ti es amor, el amor mas tierno y aun fugaz que quiero que con el tiempo se vuelva un amor maduro y capaz de muchas cosas, y quiero que sea mucho mas tiempo, porque tras toda mi locura hay alguien que te entrega su corazón, que esta loquito y no sabe como hacerlo bien pero que esta seguro de que quiere que seas tu quien lo tenga en sus manos, de todos los recuerdos que tengo siempre me quedaría con los que son contigo, estoy lejos pero un pedacito de mi alma esta al lado tuyo mientras lees esta carta, y siempre esta contigo, felices 4 meses de novios mi amor, Te amo hoy y siempre mi niña hermosa.`,

`Para el ser mas lindo y puro que conozco`,


`Hoy no estás... ¿Y mañana?`,

`Duermo pensando y sueño contigo
Me levanto temblando de ser el testigo
¿Ella en las noches frías usa mi abrigo?
¿Ella en las noches frías sueña conmigo?`,

`Hoy no estás, ¿Y mañana? y mañana me besas la frente
Hoy no estás, ¿Y mañana? me tomas la mano y no digo detente
Mañana, mañana me levantas temprano
Con un beso tardío o con tu aroma en mis manos`,

`¿Y hoy? hoy te extraño, hoy me hago daño, hoy te hago daño
Misero misero ser, ¿Soy digno de por ti ser acompañado?
Yo prefiero decirme que si, me calma la imagen de tus ojos
El retrato perfecto de tu sonrisa es bastante misericordioso`,

`¿Y si mis palabras antes de llegar perecen?
Dejaremos que los años pasen mientras las horas se queman?
Si lo puro de tus ojos emblanquece mi piel morena
Si tu eres flama y mi corazón es de canela`,

`¿Y nos dejaran? ¿Nos dejara el tiempo?
Porque el mundo ya lo encontré aunque no se si es nuevo
Yo se que contigo jamás estaré cerca del cielo
Porque tus labios y tus ojos siempre se han parecido mas al fuego`,

`Me asusta el tiempo y me matan las ansias
¿Seré victima de mis miedos? ¿O inconsciente de mi torpe arrogancia?
El recuerdo de tu risa y de tu voz limpia mi conciencia
Sueño con correr hacia tus brazos entre la brisa
y así saber que toda esta espera llevaba tu nombre`



];

let noCount = 0;
let currentStanza = 0;

function showNextStanza(){

    if(currentStanza >= poem.length){

        showEnding();

        return;

    }

    const stanza = document.createElement("div");

    stanza.className = "stanza";

   const lines = poem[currentStanza].split("\n");

    lines.forEach(line => {

    const verse = document.createElement("p");

    verse.className = "verse";

    verse.textContent = line;

    stanza.appendChild(verse);

    });

    poemContainer.appendChild(stanza);

    requestAnimationFrame(() => {

        stanza.classList.add("show");

    });

    currentStanza++;

    setTimeout(showNextStanza, 4500);

}

// Aquí guardaremos la respuesta de la primera pregunta
let firstAnswer = "";

function openQuestion() {

    sceneCountdown.classList.add("hidden");
    sceneQuestion1.classList.remove("hidden");

}

// Cuando pulsa Continuar
continueButton.addEventListener("click", () => {

    // Guardamos lo que escribió
    firstAnswer = answerInput.value;
    localStorage.setItem("firstAnswer", firstAnswer);

    sceneQuestion1.classList.add("hidden");
    sceneQuestion2.classList.remove("hidden");

});


const noMessages = [

    "¿Segura?",

    "¿Segurísima?",

    "Piensa otra vez...",

    "🥺",

    "Bueno... entonces pulsa \"Sí\" ❤️"

];

noButton.addEventListener("click", () => {

    if(noCount < noMessages.length){

        noButton.textContent = noMessages[noCount];

        noCount++;

    }

    if(noCount === noMessages.length){

        noButton.disabled = true;

        noButton.style.opacity = ".5";

        noButton.style.cursor = "default";

    }

});

yesButton.addEventListener("click", () => {

    sceneQuestion2.classList.add("hidden");
    sceneLetter.classList.remove("hidden");

});

function showEnding(){

    const ending = document.createElement("div");

    ending.className = "stanza";

    ending.innerHTML = `
        <p>Cuando te pregunté qué era lo que más me gusta de ti...</p>

        <p><strong>"${firstAnswer}"</strong></p>

        <p>Y la verdad es que me encantó leer tu respuesta.</p>

        <p>Pero mientras escribía esta carta me di cuenta de algo.</p>

        <p>Nunca podría escoger una sola cosa.</p>

        <h2 style="text-align:center; margin-top:60px;">
            Tú.
        </h2>

        <p style="text-align:center; margin-top:80px;">
            14 de julio de 2026
        </p>

        <p style="text-align:center;">
            Con todo mi amor,
        </p>

        <p style="text-align:center; font-size:1.5rem;">
            Christian
        </p>
    `;

    poemContainer.appendChild(ending);

    requestAnimationFrame(() => {

        ending.classList.add("show");

    });

}