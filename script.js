
// Matrix background effect
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCallback);
resizeCanvas();

const letters = 'アァカサタナハマヤャラワガザダバパイィキシヒミリヰギジヂビピウゥクススヘムズユズブプゼズベゼベポモヨロヨロリヰギジヂビピウゥクススヘムズユズブプゼズベゼボマヤャラワガザダバパイィキシヒミリヰギジヂビピウゥクススヘムズユズブプゼズベゼボマヤャラワガザダバパ';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#0f0';
    ctx.font = fontSize + 'px monospace';
    
    for(let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        ctx.fillText(text, x, y);
        
        if(y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(draw, 33);

// Simple year update for footer
document.getElementById('year').textContent = new Date().getFullYear();
