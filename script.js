/* Typing Animation */

const text = [
"Full Stack Developer",
"Machine Learning Enthusiast",
"AI & Data Science Student",
"AI / ML Engineer",
"RAG & Explainable AI Developer"
];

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

document.querySelector(".typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
}

setTimeout(type,120);

})();

/* Scroll Animation */

AOS.init({
duration:1000
});

/* Particle Background */

particlesJS("particles-js",{

particles:{
number:{value:80},

color:{value:"#3b82f6"},

shape:{type:"circle"},

opacity:{value:0.5},

size:{value:3},

line_linked:{
enable:true,
distance:150,
color:"#3b82f6",
opacity:0.4,
width:1
},

move:{
enable:true,
speed:2
}
}

});