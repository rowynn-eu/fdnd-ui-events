/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
const d = document;

const designLink = d.querySelector('a[href="#design"]');

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener("click", jumpHandler);

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle("jump");
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener("animationend", jumpHandler);
// **************************************************************
// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

/* *********** */
/* MARK: SCALE */
/* *********** */

// query
const frontendLink = d.querySelector('a[href="#frontend"]');

frontendLink.addEventListener("click", scaleHandler);
frontendLink.addEventListener("animationend", scaleHandler);

function scaleHandler() {
  frontendLink.classList.toggle("scale");
}

/* *************** */
/* MARK: TRANSLATE */
/* *************** */

const ampersandLink = d.querySelector('a[href="#and"]');

ampersandLink.addEventListener("click", translateHandler);
ampersandLink.addEventListener("animationend", translateHandler);

function translateHandler() {
  ampersandLink.classList.toggle("translate");
}

/* *********** */
/* MARK: SHAKE */
/* *********** */

const developmentLink = d.querySelector('a[href="#development"]');

developmentLink.addEventListener("dblclick", shakeHandler);
developmentLink.addEventListener("animationend", shakeHandler);

function shakeHandler() {
  developmentLink.classList.toggle("shake");
}

/* ************** */
/* MARK: GRADIENT */
/* ************** */

const sprint5Link = d.querySelector('a[href="#sprint-5"]');

sprint5Link.addEventListener("focus", gradientHandler);
sprint5Link.addEventListener("focusout", gradientHandler);

function gradientHandler() {
  sprint5Link.classList.toggle("gradient");
}

/* ********** */
/* MARK: SWAP */
/* ********** */

const fixLink = d.querySelector('li a[href="#fix"]');

fixLink.addEventListener("mouseover", function() {fixLink.classList.add("swap"); fixLink.textContent = "AH!"} )
fixLink.addEventListener("mouseleave", function() {fixLink.classList.remove("swap"); fixLink.textContent = "Fix"})

/* ************ */
/* MARK: ROTATE */
/* ************ */

const theLink = d.querySelector('a[href="#the"]');

theLink.addEventListener("mouseout", () => {theLink.classList.add("rotate")});
theLink.addEventListener("animationend", () => {theLink.classList.remove("rotate")});


/* ********** */
/* MARK: FLIP */
/* ********** */

const flowLink = d.querySelector('a[href="#flow"]');

flowLink.addEventListener("mousedown", () => {flowLink.classList.add("flip-down")});
flowLink.addEventListener("animationend", () => {flowLink.classList.remove("flip-down")});


flowLink.addEventListener("mouseup", () => flowLink.classList.remove("flip-down"))
// flowLink.addEventListener("animationend", () => {flowLink.classList.remove("flip-up")});


// function flipCheck() {

// if (flowLink.classList.contains("flip-up")) {
//   flowLink.classList.remove("flip-up")
// }

// else {
//   flowLink.classList.add("flip-up")
// }};
