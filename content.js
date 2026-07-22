// content.js

// Inject ruler HTML
const rulerHTML = `
<div id="alignment-ruler">
  <div class="horizontal-ruler"></div>
  <div class="vertical-ruler"></div>
</div>
`;
document.body.insertAdjacentHTML('beforeend', rulerHTML);

// Make rulers draggable
const ruler = document.getElementById('alignment-ruler');
let isDragging = false;
let offsetX, offsetY;

ruler.addEventListener('mousedown', (e) => {
  isDragging = true;
  offsetX = e.clientX - ruler.offsetLeft;
  offsetY = e.clientY - ruler.offsetTop;
});

document.addEventListener('mousemove', (e) => {
  if (isDragging) {
    ruler.style.left = (e.clientX - offsetX) + 'px';
    ruler.style.top = (e.clientY - offsetY) + 'px';
  }
});

document.addEventListener('mouseup', () => {
  isDragging = false;
});
