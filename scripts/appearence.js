export let elements = [];
elements.push(document.getElementById('oproekte'));
elements.push(document.getElementById('podrobno'));

console.log(elements);


// Функция для проверки видимости элемента
export function isVisible(element) {
    let rect = element.getBoundingClientRect();
    return (
        rect.top <= window.innerHeight / 2
    );
}

// Функция для обработки прокрутки
export function handleScroll(elements) {
    elements.forEach(element => {
        if (isVisible(element)) {
            element.classList.add('visible');
        }
    });
}

// Обработчик события прокрутки
document.addEventListener("scroll", () => handleScroll(elements));
