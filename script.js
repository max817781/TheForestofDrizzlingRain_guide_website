// Rain Effect Setup
const canvas = document.getElementById('rain-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let drops = [];

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initRain();
}

function initRain() {
    drops = [];
    const dropCount = Math.floor(width / 2); // Amount of rain (increased)
    for (let i = 0; i < dropCount; i++) {
        drops.push({
            x: Math.random() * width,
            y: Math.random() * height,
            length: Math.random() * 30 + 15, // longer
            speed: Math.random() * 15 + 20, // faster
            opacity: Math.random() * 0.4 + 0.2 // more visible
        });
    }
}

function drawRain() {
    ctx.clearRect(0, 0, width, height);
    
    ctx.strokeStyle = 'rgba(176, 224, 230, 0.5)';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    
    for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];
        
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.length * 0.1, drop.y + drop.length);
        ctx.strokeStyle = `rgba(176, 224, 230, ${drop.opacity})`;
        ctx.stroke();
        
        drop.y += drop.speed;
        drop.x += drop.speed * 0.1; // slight angle
        
        if (drop.y > height) {
            drop.y = -20;
            drop.x = Math.random() * width;
        }
    }
    
    requestAnimationFrame(drawRain);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawRain();

// Navbar Scrolled Effect & Hamburger Toggle
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); // Close mobile menu on click
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Fade-in Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '150px',
    threshold: 0.01
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// BGM Toggle Logic
const bgm = document.getElementById('bgm');
const bgmToggle = document.getElementById('bgm-toggle');
let isPlaying = false;

bgm.volume = 0.4; // Set background volume to a comfortable level

// Attempt Autoplay on load
bgm.play().then(() => {
    isPlaying = true;
    bgmToggle.textContent = '🔊';
    bgmToggle.style.transform = 'scale(1.1)';
}).catch(e => {
    console.log("Autoplay prevented by browser policy. User must click to play.", e);
});

bgmToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgm.pause();
        bgmToggle.textContent = '🔇';
        bgmToggle.style.transform = 'scale(1)';
    } else {
        bgm.play().catch(e => console.log("Audio play failed:", e));
        bgmToggle.textContent = '🔊';
        bgmToggle.style.transform = 'scale(1.1)';
    }
    isPlaying = !isPlaying;
});


// Loading Screen Logic
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if(loadingScreen) {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 1500);
        }
    }, 1500); // Display for 1.5 seconds before fading
});

// Back to Top Button Logic
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
