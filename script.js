const CORRECT_PIN = "2312"; 

let currentInput = "";
let wrongAttempts = 0;

const dots = document.querySelectorAll('.dot');
const hintText = document.getElementById('pinHintText');
const lockIcon = document.getElementById('lockIcon');

// TRANSISI OTOMATIS INTRO LOADING
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const intro = document.getElementById('sceneIntro');
        intro.classList.add('fade-out');
        
        setTimeout(() => {
            intro.classList.remove('active');
            document.getElementById('scenePin').classList.add('active');
        }, 600); 
    }, 3500);
});

function pressKey(num) {
    if (currentInput.length < 4) {
        currentInput += num;
        updateDots();
    }
}

function clearPin() {
    currentInput = currentInput.slice(0, -1);
    updateDots();
}

function updateDots() {
    dots.forEach((dot, index) => {
        if (index < currentInput.length) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
        dot.classList.remove('error');
    });

    if (currentInput.length === 4) {
        setTimeout(checkPin, 200);
    }
}

function checkPin() {
    if (currentInput.length < 4) return;

    if (currentInput === CORRECT_PIN) {
        lockIcon.innerText = "🔓";
        hintText.innerHTML = "<span style='color: #22c55e; font-weight: bold;'>Kodenya benar! Membuka surat cintamu... ❤️</span>";
        
        const mySong = document.getElementById("mySong");
        if (mySong) {
            mySong.play().catch(error => {
                console.log("Autoplay terhadang kebijakan sistem, audio dimainkan ulang.");
            });
        }
        
        setTimeout(() => {
            document.getElementById('scenePin').classList.remove('active');
            document.getElementById('sceneLetter').classList.add('active');
        }, 1000);

    } else {
        wrongAttempts++;
        currentInput = ""; 
        updateDots();
        
        dots.forEach(dot => dot.classList.add('error'));

        if (wrongAttempts === 1) {
            hintText.innerHTML = "<span style='color: #ef4444;'>Password salah sayang, dikasih petunjuk ya:<br><small style='color:#a4133c'>Petunjuk: Tanggal & bulan jadian kita 🗓️</small></span>";
        } else if (wrongAttempts >= 2) {
            hintText.innerHTML = `<span style='color: #ef4444;'>Masih salah sayangku, ini kodenya ketik:<br><small style='color:#22c55e; font-weight:bold; font-size:15px;'>${CORRECT_PIN} ya cintaku</small></span>`;
        }
    }
}

// FUNGSI MEMBUKA BUKET BUNGA
function openBouquet() {
    document.getElementById('envelopeWrapper').style.display = 'none';
    document.getElementById('flowersBloom').style.display = 'block';
}

// BACKGROUND EFEK HATI & CAHAYA TERBANG RAMAI
const heartBg = document.getElementById('heartBg');
const heartTypes = ['❤️', '🌸', '💖', '✨', '💕', '🌹'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.random() * 14 + 14;
    heart.style.fontSize = size + 'px';
    
    const duration = Math.random() * 2.5 + 3;
    heart.style.animationDuration = duration + 's';
    
    heartBg.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}
setInterval(createFloatingHeart, 300);
