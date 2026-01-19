let matrixActive = true;
const toggleButton = document.createElement('button');
toggleButton.className = 'matrix-toggle';
toggleButton.textContent = 'Désactiver Matrix';
const header = document.querySelector('header');
header.appendChild(toggleButton);

function createMatrixEffect() {
    const matrixBg = document.createElement('div');
    matrixBg.className = 'matrix-bg';
    document.body.prepend(matrixBg);

    const characters = '01';
    const columnCount = Math.floor(window.innerWidth / 35);

    function createColumn() {
        const column = document.createElement('div');
        column.className = 'matrix-column';
        
        const position = Math.floor(Math.random() * window.innerWidth);
        column.style.left = position + 'px';

        const charCount = Math.floor(Math.random() * 5) + 3;
        let currentChar = 0;
        
        let content = '';
        for (let j = 0; j < charCount; j++) {
            content += '<span class="matrix-char"></span>';
        }
        column.innerHTML = content;
        matrixBg.appendChild(column);

        function addNextChar() {
            if (currentChar < charCount) {
                const spans = column.getElementsByClassName('matrix-char');
                const char = characters[Math.floor(Math.random() * characters.length)];
                spans[currentChar].textContent = char;
                currentChar++;
                setTimeout(addNextChar, 150);
            }
        }

        addNextChar();

        column.addEventListener('animationend', () => {
            column.remove();
        });
    }

    function startDropping() {
        if (matrixActive) {
            const delay = Math.random() * 500 + 300;
            setTimeout(() => {
                createColumn();
                startDropping();
            }, delay);
        }
    }

    startDropping();
}

// Gestion du clic sur le bouton
toggleButton.addEventListener('click', () => {
    matrixActive = !matrixActive;
    toggleButton.textContent = matrixActive ? 'Désactiver Matrix' : 'Activer Matrix';
    
    if (matrixActive) {
        createMatrixEffect();
    } else {
        const matrixBg = document.querySelector('.matrix-bg');
        if (matrixBg) {
            matrixBg.remove();
        }
    }
});

// Initialisation
window.addEventListener('load', () => {
    if (matrixActive) {
        createMatrixEffect();
    }
});

// Gestion du redimensionnement
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        if (matrixActive) {
            const matrixBg = document.querySelector('.matrix-bg');
            if (matrixBg) {
                matrixBg.remove();
                createMatrixEffect();
            }
        }
    }, 250);
});