/**
 * Classe com a lógica pura do Jogo da Forca (sem dependência do DOM).
 */
class HangmanGame {
    static ACCENT_MAP = {
        'A': ['A', 'Á', 'Ã', 'Â'],
        'E': ['E', 'É', 'Ê'],
        'I': ['I', 'Í'],
        'O': ['O', 'Ó', 'Õ', 'Ô'],
        'U': ['U', 'Ú'],
        'C': ['C', 'Ç']
    };

    constructor() {
        this.maxErrors = 6;
        this.reset();
    }

    startGame(secretWord, theme, hint) {
        const rawSecretWord = secretWord.trim();
        this.theme = theme.trim();
        this.hint = hint.trim();

        if (!rawSecretWord || !this.theme || !this.hint) {
            return false;
        }

        if (!/^[a-záéíóúãõêôâçA-ZÁÉÍÓÚÃÕÊÔÂÇ0-9\s-]+$/.test(rawSecretWord)) {
            return false;
        }

        this.secretWord = rawSecretWord.toUpperCase();
        this.gameActive = true;
        this.gameWon = false;
        this.gameLost = false;
        this.hintShown = false;
        this.guessedLetters.clear();
        this.wrongLetters.clear();
        this.markedLetters.clear();
        this.currentErrors = 0;

        for (const char of this.secretWord) {
            if (char === ' ' || char === '-') {
                this.guessedLetters.add(char);
            }
        }

        return true;
    }

    guessLetter(letter) {
        if (!this.gameActive || this.guessedLetters.has(letter)) {
            return false;
        }

        const variations = HangmanGame.ACCENT_MAP[letter] || [letter];

        for (const variant of variations) {
            this.guessedLetters.add(variant);
        }

        const hasLetter = variations.some(v => this.secretWord.includes(v));

        if (!hasLetter) {
            this.wrongLetters.add(letter);
            this.currentErrors++;
        }

        if (this.currentErrors === this.maxErrors - 1 && !this.hintShown) {
            this.hintShown = true;
        }

        if (this.checkWin()) {
            this.endGame(true);
        } else if (this.currentErrors >= this.maxErrors) {
            this.endGame(false);
        }

        return hasLetter;
    }

    toggleMarkLetter(letter) {
        if (this.guessedLetters.has(letter)) {
            return false;
        }

        if (this.markedLetters.has(letter)) {
            this.markedLetters.delete(letter);
            return false;
        }

        this.markedLetters.add(letter);
        return true;
    }

    checkWin() {
        return this.secretWord.split('').every(letter => {
            if (letter === ' ' || letter === '-') return true;
            if (/[0-9]/.test(letter)) return true;
            if (this.guessedLetters.has(letter)) return true;

            for (const variations of Object.values(HangmanGame.ACCENT_MAP)) {
                if (variations.includes(letter)) {
                    return variations.some(v => this.guessedLetters.has(v));
                }
            }
            return false;
        });
    }

    endGame(victory) {
        this.gameActive = false;
        if (victory) {
            this.gameWon = true;
        } else {
            this.gameLost = true;
        }
    }

    getWordDisplay() {
        return this.secretWord.split('').map(letter => {
            if (letter === ' ') return ' ';
            if (letter === '-') return '-';
            if (/[0-9]/.test(letter)) return letter;
            return this.guessedLetters.has(letter) ? letter : '_';
        }).join('');
    }

    getStats() {
        return {
            errorsLeft: Math.max(0, this.maxErrors - this.currentErrors),
            wrongLetters: Array.from(this.wrongLetters),
            totalAttempts: this.guessedLetters.size,
            currentErrors: this.currentErrors,
            maxErrors: this.maxErrors
        };
    }

    reset() {
        this.secretWord = '';
        this.theme = '';
        this.hint = '';
        this.guessedLetters = new Set();
        this.wrongLetters = new Set();
        this.markedLetters = new Set();
        this.currentErrors = 0;
        this.gameActive = false;
        this.gameWon = false;
        this.gameLost = false;
        this.hintShown = false;
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = HangmanGame;
}
