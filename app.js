// *---------------- Start contact button animition --------------------*
const ball = document.getElementById('neonBall');
const mainDiv = document.getElementById('main_div'); // add this
let posY = 0;
let speed = 4;
let gravity = 0.5;
let bounce = 0.9;
let velocity = 0;

// Horizontal movement variables
let posX = 100;
let dirX = 2;

function animate() {
  // Vertical movement (bounce)
  velocity += gravity;
  posY += velocity;

  if (posY + ball.offsetHeight > mainDiv.offsetHeight) {
    posY = mainDiv.offsetHeight - ball.offsetHeight;
    velocity *= -bounce;
  }

  // Horizontal movement (left-right)
  posX += dirX;
  if (posX + ball.offsetWidth > mainDiv.offsetWidth || posX < 0) {
    dirX *= -1;
  }
  ball.style.top = posY + 'px';
  ball.style.left = posX + 'px';

  requestAnimationFrame(animate);
}

animate();
// *---------------- End contact button animition --------------------*



