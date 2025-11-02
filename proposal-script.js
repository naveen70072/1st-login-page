const envelope = document.getElementById('envelope');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const continueBtn = document.getElementById('continueBtn');
const mainContainer = document.getElementById('mainContainer');
const questionContainer = document.getElementById('questionContainer');
const responseContainer = document.getElementById('responseContainer');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const responseTitle = document.getElementById('responseTitle');
const responseText = document.getElementById('responseText');
const celebration = document.getElementById('celebration');

let envelopeOpened = false;
let noClickCount = 0;

envelope.addEventListener('click', () => {
    if (!envelopeOpened) {
        envelope.classList.add('opened');
        envelopeOpened = true;
        
        setTimeout(() => {
            continueBtn.classList.remove('hidden');
        }, 1000);
    }
});

continueBtn.addEventListener('click', () => {
    mainContainer.style.display = 'none';
    questionContainer.classList.remove('hidden');
});

yesBtn.addEventListener('click', () => {
    questionContainer.style.display = 'none';
    responseContainer.classList.remove('hidden');
    
    responseTitle.textContent = 'YES! 🎉💕';
    responseText.textContent = 'You just made me the happiest person in the world! I promise to cherish every moment with you. ❤️';
    celebration.textContent = '🎊 💖 🎉 💕 ✨';
    
    createConfetti();
});

noBtn.addEventListener('click', (e) => {
    noClickCount++;
    
    const messages = [
        "Are you sure? Think again! 🥺",
        "Please? Just one chance? 💔",
        "My heart is breaking... 😢",
        "I'll wait forever if I have to... ⏳",
        "You're making this really hard... 😭"
    ];
    
    if (noClickCount < messages.length) {
        const button = e.target;
        button.textContent = messages[noClickCount - 1];
        
        const randomX = Math.random() * (window.innerWidth - 200);
        const randomY = Math.random() * (window.innerHeight - 100);
        
        button.style.position = 'fixed';
        button.style.left = randomX + 'px';
        button.style.top = randomY + 'px';
        
        yesBtn.style.transform = `scale(${1 + noClickCount * 0.2})`;
    } else {
        questionContainer.style.display = 'none';
        responseContainer.classList.remove('hidden');
        
        responseTitle.textContent = 'I understand... 💔';
        responseText.textContent = 'But I had to try. You mean the world to me, and I hope one day you might feel the same way.';
        celebration.textContent = '😢';
    }
});

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6ab04c', '#c44569'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            confetti.style.transition = 'all 3s ease-out';
            confetti.style.zIndex = '1000';
            confetti.style.borderRadius = '50%';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() - 0.5) * 200) + 'px';
                confetti.style.opacity = '0';
            }, 10);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        heart.style.animationDelay = (index * 2) + 's';
    });
});
