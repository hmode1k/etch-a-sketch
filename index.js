let gridSize = parseInt(prompt('Enter Grid Size (max is 100'));
const gridContainer = document.getElementById('grid-container');

const colorPicker =  document.getElementById('color-picker');

let coloringType = 'color';
let hue = 0
let color = colorPicker.value;

colorPicker.addEventListener('input', function(event) {
    color = event.target.value;
    coloringType = 'color';
})



while (gridSize > 101) {
     gridSize = parseInt(prompt('Enter Grid Size Less Than 100'));
}

createGrid(gridSize);


function createGrid(size) {

    let pixelCount = size * size;

    for (let i = 0; i < pixelCount; i++) {
        let pixel = document.createElement('div');
        pixel.classList.add('pixel');
        pixel.style.backgroundColor = 'white';
        pixel.style.flex = `0 0 calc(100%/${gridSize})`;
        pixel.dataset.Lightness = 100;
        pixel.addEventListener('mouseover', () => {
            draw(pixel);
        });

        gridContainer.appendChild(pixel);
    }
}


function resize() {
    gridSize = parseInt(prompt('Enter Grid Size (max is 100'));
    while (gridSize > 101) {
     gridSize = parseInt(prompt('Enter Grid Size Less Than 100'));
    }
    gridContainer.innerHTML = '';
    createGrid(gridSize)
}

function erase() {
    gridContainer.innerHTML = '';
    createGrid(gridSize);
}

function changeColor(type) {
    if (type === 'greyScale') {
        coloringType = 'greyScale'
    } 
    else if (type === 'rainbow') {
        coloringType = 'rainbow'
    }
}


function draw(item) {
    if (coloringType === 'rainbow') {
        item.style.backgroundColor = `hsl(${hue}, 100%, 50%)`;
        hue = (hue + 6) % 360;
    }
    else if (coloringType === 'greyScale') {
        let currentLightness = item.dataset.Lightness;
        let newLightness = currentLightness - 10;
        item.style.backgroundColor = `hsl(0, 0%, ${newLightness}%)`
        item.dataset.Lightness = newLightness;
    }
    else {
        item.style.backgroundColor = color;
    }
}