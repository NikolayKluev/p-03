import { elements, handleScroll } from "./appearence.js";

document.addEventListener('DOMContentLoaded', () => {

    elements.length = 0;
    elements.push(document.getElementById('podrobno'));
    elements.push(document.getElementById('raspol'));

    document.addEventListener('scroll', () => handleScroll(elements));
});

