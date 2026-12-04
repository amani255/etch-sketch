const pencil = document.querySelector('.thepencil');
let boards = document.querySelector('.board');
const reset_button = document.querySelector('[data-button="x_reset"]');

pencil.addEventListener('mouseenter', () => {
  pencil.style.cursor = "url('./assets/pencil.svg') 2 22, auto";
});

for(let i=0; i<256; i++){
    let cell = document.createElement("div");
    cell.className = "cell border border-gray-300";
    boards.append(cell);
};

boards.addEventListener('click', (event) => {
    if(event.target.classList.contains('cell')){
        event.target.style.backgroundColor = "black";
    }
})

reset_button.addEventListener('click', () => {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.style.backgroundColor = "white";
    });
} );

const rainbowBtn = document.querySelector('[data-button="y_reset"]');
let isRainbow = false;

// 1. Toggle Rainbow Mode on/off when clicking the second button
rainbowBtn.addEventListener('click', () => {
  isRainbow = !isRainbow;
  rainbowBtn.textContent = isRainbow ? '🌈' : '⏺️';
});

// 2. Helper function to generate a random RGB color
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// 3. Update your board click listener to check isRainbow
boards.addEventListener('click', (event) => {
  if (event.target.classList.contains('cell')) {
    event.target.style.backgroundColor = isRainbow ? getRandomColor() : 'black';
  }
});
