/* Respect reduced-motion preferences */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Typing Animation */
const text = [
"Full Stack Developer",
"Machine Learning Enthusiast",
"AI & Data Science Student",
"AI / ML Engineer",
"RAG & Explainable AI Developer"
];

const typingElement = document.querySelector(".typing");

if (reduceMotion) {
if (typingElement) {
typingElement.textContent = text[0];
}
} else {
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

if (typingElement) {
typingElement.textContent = letter;
}

if(letter.length === currentText.length){
count++;
index = 0;
}

setTimeout(type,120);

})();
}

/* Scroll Animation */
if (reduceMotion) {
document.querySelectorAll("[data-aos]").forEach((element) => {
element.removeAttribute("data-aos");
});
}

if (window.AOS) {
AOS.init({
duration:700,
once:true,
disable:reduceMotion
});
}

/* Particle Background */
if (!reduceMotion && window.particlesJS) {
particlesJS("particles-js",{

particles:{
number:{value:45},

color:{value:"#3b82f6"},

shape:{type:"circle"},

opacity:{value:0.35},

size:{value:2.5},

line_linked:{
enable:true,
distance:150,
color:"#3b82f6",
opacity:0.2,
width:1
},

move:{
enable:true,
speed:1.2
}
}

});
}
