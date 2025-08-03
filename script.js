// --- Setup ---
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const box = 20;
const canvasSize = 400;

// --- Game State ---
let snake;
let food;
let score;
let direction;
let gameInterval; // To hold the setInterval reference

// --- Event Listeners ---
document.addEventListener('keydown', handleKeyPress);
document.getElementById('restart').addEventListener('click', startGame);
document.getElementById('up').addEventListener('click', () => setDirection('UP'));
document.getElementById('down').addEventListener('click', () => setDirection('DOWN'));
document.getElementById('left').addEventListener('click', () => setDirection('LEFT'));
document.getElementById('right').addEventListener('click', () => setDirection('RIGHT'));

// --- Core Functions ---

function startGame() {
    // Clear any previous game loop
    if (gameInterval) {
        clearInterval(gameInterval);
    }

    // Reset the game state to its initial values
    snake = [{ x: 10 * box, y: 10 * box }];
    score = 0;
    direction = null; // The game waits for this to be set

    createFood();

    // Start the main game loop
    gameInterval = setInterval(gameLoop, 120); // Speed of the game
}

function gameLoop() {
    update();
    draw();
}

function update() {
    // Don't move the snake until the first direction is set
    if (direction === null) {
        return;
    }

    // Create a new head based on the current direction
    const head = { x: snake[0].x, y: snake[0].y };
    if (direction === 'LEFT') head.x -= box;
    if (direction === 'UP') head.y -= box;
    if (direction === 'RIGHT') head.x += box;
    if (direction === 'DOWN') head.y += box;

    // If the new head causes a collision, stop the game
    if (checkCollision(head)) {
        clearInterval(gameInterval);
        return;
    }

    // Add the new head to the front of the snake
    snake.unshift(head);

    // Check if the snake ate the food
    if (head.x === food.x && head.y === food.y) {
        score++;
        createFood(); // Create a new piece of food
    } else {
        // If no food was eaten, remove the tail segment
        snake.pop();
    }
}

function draw() {
    // Clear the entire canvas
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // Draw the snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? '#2980b9' : '#3498db'; // Head is a different color
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = '#ecf0f1';
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw the food
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(food.x, food.y, box, box);

    // Draw the score
    ctx.fillStyle = 'white';
    ctx.font = '25px Arial';
    ctx.fillText("Puntuación: " + score, 1 * box, 1.6 * box);

    // If the game is over, show the Game Over message
    if (direction !== null && checkCollision(snake[0])) {
        showGameOver();
    }
}

function showGameOver() {
    ctx.fillStyle = 'rgba(44, 62, 80, 0.8)';
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = 'white';
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Game Over', canvasSize / 2, canvasSize / 2 - 20);
    ctx.font = '20px Arial';
    ctx.fillText('Puntuación: ' + score, canvasSize / 2, canvasSize / 2 + 20);
    ctx.textAlign = 'start'; // Reset alignment
}

// --- Helper Functions ---

function handleKeyPress(event) {
    const key = event.keyCode;
    if (key === 37) setDirection('LEFT');
    else if (key === 38) setDirection('UP');
    else if (key === 39) setDirection('RIGHT');
    else if (key === 40) setDirection('DOWN');
}

function setDirection(newDir) {
    // Prevents the snake from reversing on itself
    if (direction === 'RIGHT' && newDir === 'LEFT') return;
    if (direction === 'LEFT' && newDir === 'RIGHT') return;
    if (direction === 'DOWN' && newDir === 'UP') return;
    if (direction === 'UP' && newDir === 'DOWN') return;
    direction = newDir;
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
    // Ensure food doesn't spawn on the snake
    for (const segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            createFood(); // If it did, try again
            return;
        }
    }
}

function checkCollision(head) {
    // Check for wall collision
    if (head.x < 0 || head.x >= canvasSize || head.y < 0 || head.y >= canvasSize) {
        return true;
    }
    // Check for self-collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

// --- Initial Start ---
startGame();
