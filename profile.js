// profile.js - prints my profile card
const firstName = "Gvanca";
const city = "Tbilisi";
let age = 20;
let sessionsDone = 1;
let isStudent = true;

sessionsDone = sessionsDone + 1;

console.log(`Hi, I am ${firstName}.`);
console.log(`I live in ${city}.`);
console.log(`I am ${age} years old.`);
console.log(`Sessions done: ${sessionsDone}.`);
console.log(`Am I a student? ${isStudent}.`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);