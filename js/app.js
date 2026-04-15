/**
 * Controlador da interface — conecta a lógica do jogo ao DOM.
 */
document.addEventListener('DOMContentLoaded', () => {
    const game = new HangmanGame();
    const hangmanCanvas = new HangmanCanvas(document.getElementById('hangmanCanvas'));
    const audio = new AudioManager();

    const els = {
        setupForm: document.getElementById('setupForm'),
        setupScreen: document.getElementById('setupScreen'),
        gameScreen: document.getElementById('gameScreen'),
        wordDisplay: document.getElementById('wordDisplay'),
        keyboard: document.getElementById('keyboard'),
        gameModal: document.getElementById('gameModal'),
        modalContent: document.getElementById('modalContent'),
        modalTitle: document.getElementById('modalTitle'),
        modalWord: document.getElementById('modalWord'),
        themeDisplay: document.getElementById('themeDisplay'),
        errorsLeft: document.getElementById('errorsLeft'),
        wrongLetters: document.getElementById('wrongLetters'),
        totalAttempts: document.getElementById('totalAttempts'),
        hintButton: document.getElementById('hintButton'),
        hintModal: document.getElementById('hintModal'),
        hintModalText: document.getElementById('hintModalText'),
        hintCloseBtn: document.getElementById('hintCloseBtn'),
        alertModal: document.getElementById('alertModal'),
        alertTitle: document.getElementById('alertTitle'),
        alertText: document.getElementById('alertText'),
        alertOkBtn: document.getElementById('alertOkBtn'),
        playAgainBtn: document.getElementById('playAgainBtn')
    };

    // --- Event listeners ---
    els.setupForm.addEventListener('submit', handleStartGame);
    els.playAgainBtn.addEventListener('click', handleReset);
    els.hintButton.addEventListener('click', () => els.hintModal.classList.add('visible'));
    els.hintCloseBtn.addEventListener('click', closeHintModal);
    els.hintModal.addEventListener('click', (e) => {
        if (e.target === els.hintModal) closeHintModal();
    });
    els.alertOkBtn.addEventListener('click', closeAlertModal);
    els.alertModal.addEventListener('click', (e) => {
        if (e.target === els.alertModal) closeAlertModal();
    });

    // --- Handlers ---
    function handleStartGame(e) {
        e.preventDefault();

        const word = document.getElementById('secretWord').value;
        const theme = document.getElementById('wordTheme').value;
        const hint = document.getElementById('wordHint').value;

        const started = game.startGame(word, theme, hint);

        if (!started) {
            if (!word.trim() || !theme.trim() || !hint.trim()) {
                showAlert('Atenção', 'Por favor, preencha todos os campos!');
            } else {
                showAlert('Erro na Palavra', 'A palavra pode conter apenas letras, acentos, números, hífens e espaços!');
            }
            return;
        }

        els.themeDisplay.textContent = `Tema: ${game.theme}`;
        els.setupScreen.classList.add('hidden');
        els.gameScreen.classList.remove('hidden');
        els.gameModal.classList.remove('visible');

        createKeyboard();
        updateDisplay();
        hangmanCanvas.draw(0);
    }

    function createKeyboard() {
        els.keyboard.innerHTML = '';
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';

        for (const char of letters) {
            els.keyboard.appendChild(createKeyButton(char, 'key-btn'));
        }
        for (const char of numbers) {
            els.keyboard.appendChild(createKeyButton(char, 'key-btn number'));
        }
    }

    function createKeyButton(char, className) {
        const btn = document.createElement('button');
        btn.textContent = char;
        btn.className = className;
        btn.addEventListener('click', (e) => handleKeyClick(e, char, btn));
        btn.addEventListener('contextmenu', (e) => handleRightClick(e, char, btn));
        return btn;
    }

    function handleKeyClick(e, letter, btn) {
        e.preventDefault();
        if (!game.gameActive || game.guessedLetters.has(letter) || game.markedLetters.has(letter)) {
            return;
        }

        const prevHintShown = game.hintShown;
        const hit = game.guessLetter(letter);

        btn.disabled = true;

        if (hit) {
            btn.classList.add('correct');
            audio.playCorrect();
        } else {
            btn.classList.add('wrong');
            audio.playWrong();
            els.gameScreen.classList.add('shake');
            setTimeout(() => els.gameScreen.classList.remove('shake'), 500);
        }

        updateDisplay();
        hangmanCanvas.draw(game.currentErrors);

        if (!prevHintShown && game.hintShown) {
            showHint();
        }

        if (game.gameWon) {
            endGameUI(true);
        } else if (game.gameLost) {
            endGameUI(false);
        }
    }

    function handleRightClick(e, letter, btn) {
        e.preventDefault();
        if (game.guessedLetters.has(letter)) return;

        const marked = game.toggleMarkLetter(letter);
        btn.classList.toggle('marked', marked);
    }

    // --- UI updates ---
    function updateDisplay() {
        const display = game.secretWord.split('').map(letter => {
            if (letter === ' ') return '&nbsp;';
            if (letter === '-') return '<span class="word-letter correct">-</span>';
            if (/[0-9]/.test(letter)) {
                return `<span class="word-letter correct" style="color:#3b82f6;font-weight:bold">${letter}</span>`;
            }
            return game.guessedLetters.has(letter)
                ? `<span class="word-letter correct">${letter}</span>`
                : '<span class="word-letter">_</span>';
        }).join('');

        els.wordDisplay.innerHTML = display;

        const stats = game.getStats();
        els.errorsLeft.textContent = stats.errorsLeft;
        els.wrongLetters.textContent = stats.wrongLetters.length > 0 ? stats.wrongLetters.join(', ') : '-';
        els.totalAttempts.textContent = stats.totalAttempts;
    }

    function showHint() {
        els.hintButton.classList.add('show');
        els.hintModalText.textContent = game.hint;
    }

    function endGameUI(victory) {
        if (victory) {
            els.modalTitle.textContent = '🎉 Parabéns!';
            els.modalContent.classList.remove('defeat');
            els.modalContent.classList.add('victory');
            createConfetti();
            audio.playVictory();
        } else {
            els.modalTitle.textContent = '😢 Game Over';
            els.modalContent.classList.remove('victory');
            els.modalContent.classList.add('defeat');
            audio.playDefeat();
        }

        els.modalWord.textContent = `A palavra era: ${game.secretWord}`;
        els.gameModal.classList.add('visible');
    }

    function createConfetti() {
        const colors = ['#667eea', '#764ba2', '#22c55e', '#fbbf24', '#ef4444'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3500);
        }
    }

    function handleReset() {
        game.reset();
        els.gameScreen.classList.add('hidden');
        els.setupScreen.classList.remove('hidden');
        els.setupForm.reset();
        els.gameScreen.classList.remove('shake');
        els.gameModal.classList.remove('visible');
        closeHintModal();
        els.hintButton.classList.remove('show');
    }

    // --- Modais ---
    function showAlert(title, message) {
        els.alertTitle.textContent = title;
        els.alertText.textContent = message;
        els.alertModal.classList.add('visible');
    }

    function closeAlertModal() {
        els.alertModal.classList.remove('visible');
    }

    function closeHintModal() {
        els.hintModal.classList.remove('visible');
    }
});
