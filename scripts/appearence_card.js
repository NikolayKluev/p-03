import { isVisible } from "./appearence.js";

function appearence() {
    const elements = document.getElementsByClassName('infra-card');
    const div = document.getElementById('infra');

    if (isVisible(div)) {
        for (let i = 0; i < elements.length; i++) {
            setTimeout(() => {
                elements[i].classList.add('visible');
            }, 200 * (i + 1))
        }
    }
}


document.addEventListener("scroll", appearence);