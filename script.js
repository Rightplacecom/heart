document.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('login-page');
    const mainPage = document.getElementById('main-page');
    const loginBtn = document.getElementById('login-btn');
    const passwordInput = document.getElementById('password');
    const errorMsg = document.getElementById('error-msg');

    const welcomeText = document.getElementById('welcome-text');
    const letterTrigger = document.getElementById('letter-trigger');
    const confessionModal = document.getElementById('confession-modal');
    const closeBtn = document.querySelector('.close-btn');
    const poemLines = document.querySelectorAll('.poem-content p');

    const audio1 = document.getElementById('bg-music-1');
    const audio2 = document.getElementById('bg-music-2');

    // Set CSS variable for modal line indices (for staggered animation)
    poemLines.forEach((p, index) => {
        p.style.setProperty('--line-index', index);
    });

    // Handle Login
    const handleLogin = () => {
        const password = passwordInput.value;
        if (password === '0000') {
            transitionToMain();
        } else {
            errorMsg.style.display = 'block';
            passwordInput.value = '';
            passwordInput.focus();
            // Simple shake effect on error
            loginPage.querySelector('.glass-card').style.animation = 'shake 0.5s';
            setTimeout(() => {
                loginPage.querySelector('.glass-card').style.animation = '';
            }, 500);
        }
    };

    loginBtn.addEventListener('click', handleLogin);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });

    const transitionToMain = () => {
        // Start the fade out of the login page
        loginPage.style.opacity = '0';

        setTimeout(() => {
            // Now that the page is invisible, stop the first song
            audio1.pause();
            audio1.currentTime = 0;

            // Start the second song for the main page
            audio2.play().catch(e => console.log("Audio 2 play failed:", e));

            loginPage.style.display = 'none';
            mainPage.style.display = 'flex';
            setTimeout(() => {
                mainPage.classList.add('active');
                startWelcomeAnimation();
            }, 50);
        }, 1000); // 1 second matches the CSS transition time
    };

    // Word-by-word Rendering: "hello shreya"
    const startWelcomeAnimation = () => {
        const message = "hello shreya";
        const words = message.split(' ');
        welcomeText.innerHTML = '';

        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.innerText = word;
            // Delay each word by 0.6s to create a rhythmic reveal
            span.style.animationDelay = `${index * 0.6}s`;
            welcomeText.appendChild(span);
        });
    };

    // Confession Modal Logic
    letterTrigger.addEventListener('click', () => {
        confessionModal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        confessionModal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === confessionModal) {
            confessionModal.classList.remove('active');
        }
    });

    // Start first audio on first interaction
    const startAudio = () => {
        audio1.play().then(() => {
            document.removeEventListener('click', startAudio);
            document.removeEventListener('keydown', startAudio);
            document.removeEventListener('touchstart', startAudio);
        }).catch(e => console.log("Audio 1 play failed:", e));
    };

    document.addEventListener('click', startAudio);
    document.addEventListener('keydown', startAudio);
    document.addEventListener('touchstart', startAudio);
});

// CSS Injection for shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
