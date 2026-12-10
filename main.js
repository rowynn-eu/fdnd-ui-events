/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen

// Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent

// **************************************************************
const d = document;

const designLink = d.querySelector('a[href="#design"]');

designLink.addEventListener("click", jumpHandler);

function jumpHandler() {
  designLink.classList.toggle("jump");
}

designLink.addEventListener("animationend", jumpHandler);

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

fixLink.addEventListener("mouseover", function () {
  fixLink.classList.add("swap");
  fixLink.textContent = "AH!";
});
fixLink.addEventListener("mouseleave", function () {
  fixLink.classList.remove("swap");
  fixLink.textContent = "Fix";
});

/* ************ */
/* MARK: ROTATE */
/* ************ */

const theLink = d.querySelector('a[href="#the"]');

theLink.addEventListener("mouseout", () => {
  theLink.classList.add("rotate");
});
theLink.addEventListener("animationend", () => {
  theLink.classList.remove("rotate");
});

/* ********** */
/* MARK: FLIP */
/* ********** */

const flowLink = d.querySelector('a[href="#flow"]');

flowLink.addEventListener("mousedown", () => {
  flowLink.classList.add("flip-down");
});
flowLink.addEventListener("mouseup", () => flowLink.classList.remove("flip-down"));
flowLink.addEventListener("mouseleave", () => flowLink.classList.remove("flip-down"));

/* ********* */
/* MARK: HEX */
/* ********* */

const userLink = d.querySelector('a[href="#user"]');
const userContent = d.querySelector("#userContent");
d.addEventListener("keyup", keyCheck);

function keyCheck(event) {
  const key = event.key;
  const colors = {
    // i'm trying to map each letter to a color
    // remaining ones are plucked from: https://en.wikipedia.org/wiki/List_of_colors_(alphabetical)
    a: "aqua",
    b: "blue",
    c: "coral",
    d: "darkSlateGray",
    e: "#50C878", // emerald
    f: "forestGreen",
    g: "gold",
    h: "hotPink",
    i: "indigo",
    j: "#343434", // jet
    k: "khaki",
    l: "lavender",
    m: "maroon",
    n: "navy",
    o: "orange",
    p: "peru",
    q: "#51484F", // quartz
    r: "red",
    s: "silver",
    t: "tan",
    u: "#FFDDCA", // unbleached silk
    v: "violet",
    w: "wheat",
    x: "#F1B42F", // xanthous
    y: "yellow",
    z: "#91E0B7", // zeal
  };

  // console.log(event.key);

  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/in
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors
  // bracket notation lets me searc up the list of objects i made

  if (key in colors) {
    userLink.style = "background-color:" + colors[key];
  }
  userContent.textContent = event.key.toUpperCase();
}


/* ********************* */
/* MARK: INFLATE/DEFLATE */
/* ********************* */

const interfaceLink = d.querySelector('a[href="#interface"]');

d.addEventListener("keydown", () => {
  interfaceLink.classList.add("inflate");
});
d.addEventListener("keyup", () => {
  interfaceLink.classList.remove("inflate");
});
d.addEventListener("keyup", () => {
  interfaceLink.classList.add("deflate");
});
d.addEventListener("animationend", () => {
  interfaceLink.classList.remove("deflate");
});



/* ***************** */
/* MARK: GROW/SHRINK */
/* ***************** */

const eventsLink = d.querySelector('a[href="#events"]');
let fontSize = 32;


d.addEventListener("wheel", fontHandler);
// https://www.w3schools.com/jsref/jsref_operators.asp
// += x = x + y
// -= x = x - y
// https://www.w3schools.com/jsref/prop_style_fontsize.asp
// https://www.w3schools.com/jsref/jsref_min.asp
// https://stackoverflow.com/questions/11409895/whats-the-most-elegant-way-to-cap-a-number-to-a-segment
//  return Math.min(Math.max(this, min), max);

function fontHandler(event) {
  // console.log(event);
  fontSize -= event.deltaY * 0.01;
  fontSize = Math.min(Math.max(fontSize, 24), 40);

  eventsLink.style.fontSize = fontSize + "px";
}

/* ********************* */
/* MARK: RADIALGRADEINT  */
/* ********************* */

const interactionLink = d.querySelector('a[href="#interaction"]');

interactionLink.addEventListener("mousemove", moveGradient);
interactionLink.addEventListener("mouseenter", () => {interactionLink.style.setProperty("background", "conic-gradient(from 90deg at 0.5em 0.5em, transparent 90deg, #0003 0 225deg, #0001 0), radial-gradient(circle at var(--mousemove-x) var(--mousemove-y) in oklch, #5BCEFA 10%, #fff 20%, #F5A9B8 30%)")});
interactionLink.addEventListener("mouseleave", () => {interactionLink.style.setProperty("background", "conic-gradient(from 90deg at 0.5em 0.5em, transparent 90deg, #0003 0 225deg, #0001 0), #F5A9B8")});
// https://www.w3schools.com/jsref/prop_cssstyle_csstext.asp
function moveGradient(event) {
  interactionLink.style.setProperty("--mousemove-x", event.offsetX + "px");
  interactionLink.style.setProperty("--mousemove-y", event.offsetY + "px");
}