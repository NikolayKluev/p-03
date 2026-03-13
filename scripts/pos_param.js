const param = document.getElementById('param');
const viewportWidth = document.documentElement.clientWidth;


if (viewportWidth > 833 && viewportWidth < 905) {
    param.style.display = 'none';
} else if (viewportWidth >= 905) {
    param.style.left = `${viewportWidth * 0.63}px`;
}



