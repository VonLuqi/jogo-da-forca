const HangmanGame = require('../js/HangmanGame');

describe('Jogo da Forca', () => {
    let game;

    beforeEach(() => {
        game = new HangmanGame();
    });

    // =========================================================
    // 1. Inicialização
    // =========================================================
    describe('Inicialização do Jogo', () => {
        test('inicia com dados válidos', () => {
            const result = game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
            expect(result).toBe(true);
            expect(game.secretWord).toBe('CACHORRO');
            expect(game.theme).toBe('Animais');
            expect(game.hint).toBe('Melhor amigo do homem');
            expect(game.gameActive).toBe(true);
            expect(game.currentErrors).toBe(0);
        });

        test('converte a palavra para maiúsculas', () => {
            game.startGame('cachorro', 'Animais', 'Melhor amigo do homem');
            expect(game.secretWord).toBe('CACHORRO');
        });

        test('falha se a palavra estiver vazia', () => {
            expect(game.startGame('', 'Animais', 'Dica')).toBe(false);
            expect(game.gameActive).toBe(false);
        });

        test('falha se o tema estiver vazio', () => {
            expect(game.startGame('CACHORRO', '', 'Dica')).toBe(false);
            expect(game.gameActive).toBe(false);
        });

        test('falha se a dica estiver vazia', () => {
            expect(game.startGame('CACHORRO', 'Animais', '')).toBe(false);
            expect(game.gameActive).toBe(false);
        });

        test('aceita palavras com acentos', () => {
            expect(game.startGame('AÇÚCAR', 'Alimentos', 'Doce')).toBe(true);
            expect(game.secretWord).toBe('AÇÚCAR');
        });

        test('aceita palavras com números', () => {
            expect(game.startGame('FIFA2024', 'Jogos', 'Jogo de futebol')).toBe(true);
            expect(game.secretWord).toBe('FIFA2024');
        });

        test('aceita palavras com hífens', () => {
            expect(game.startGame('GUARDA-CHUVA', 'Objetos', 'Protege da chuva')).toBe(true);
            expect(game.guessedLetters.has('-')).toBe(true);
        });

        test('aceita palavras com espaços', () => {
            expect(game.startGame('RIO DE JANEIRO', 'Cidades', 'Cidade maravilhosa')).toBe(true);
            expect(game.guessedLetters.has(' ')).toBe(true);
        });

        test('rejeita palavras com caracteres especiais inválidos', () => {
            expect(game.startGame('PALAVRA@#$', 'Teste', 'Teste')).toBe(false);
        });
    });

    // =========================================================
    // 2. Adivinhação de Letras
    // =========================================================
    describe('Sistema de Adivinhação', () => {
        beforeEach(() => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
        });

        test('aceita uma letra correta', () => {
            expect(game.guessLetter('C')).toBe(true);
            expect(game.guessedLetters.has('C')).toBe(true);
            expect(game.currentErrors).toBe(0);
        });

        test('rejeita uma letra incorreta', () => {
            expect(game.guessLetter('X')).toBe(false);
            expect(game.wrongLetters.has('X')).toBe(true);
            expect(game.currentErrors).toBe(1);
        });

        test('não permite adivinhar a mesma letra duas vezes', () => {
            game.guessLetter('C');
            expect(game.guessLetter('C')).toBe(false);
        });

        test('não permite adivinhar quando o jogo não está ativo', () => {
            game.gameActive = false;
            expect(game.guessLetter('C')).toBe(false);
        });

        test('incrementa tentativas totais', () => {
            game.guessLetter('C');
            game.guessLetter('A');
            expect(game.guessedLetters.size).toBeGreaterThan(0);
        });
    });

    // =========================================================
    // 3. Tratamento de Acentos
    // =========================================================
    describe('Tratamento de Acentos', () => {
        test('A revela A, Á, Ã, Â', () => {
            game.startGame('AÇÚCAR', 'Alimentos', 'Doce');
            game.guessLetter('A');
            expect(game.guessedLetters.has('A')).toBe(true);
            expect(game.guessedLetters.has('Á')).toBe(true);
            expect(game.guessedLetters.has('Ã')).toBe(true);
            expect(game.guessedLetters.has('Â')).toBe(true);
        });

        test('E revela E, É, Ê', () => {
            game.startGame('CAFÉ', 'Bebidas', 'Quente');
            game.guessLetter('E');
            expect(game.guessedLetters.has('E')).toBe(true);
            expect(game.guessedLetters.has('É')).toBe(true);
            expect(game.guessedLetters.has('Ê')).toBe(true);
        });

        test('I revela I, Í', () => {
            game.startGame('ÍRIS', 'Anatomia', 'Parte do olho');
            game.guessLetter('I');
            expect(game.guessedLetters.has('I')).toBe(true);
            expect(game.guessedLetters.has('Í')).toBe(true);
        });

        test('O revela O, Ó, Õ, Ô', () => {
            game.startGame('LIMÃO', 'Frutas', 'Cítrico');
            game.guessLetter('O');
            expect(game.guessedLetters.has('O')).toBe(true);
            expect(game.guessedLetters.has('Ó')).toBe(true);
            expect(game.guessedLetters.has('Õ')).toBe(true);
            expect(game.guessedLetters.has('Ô')).toBe(true);
        });

        test('U revela U, Ú', () => {
            game.startGame('ÚMIDO', 'Adjetivos', 'Molhado');
            game.guessLetter('U');
            expect(game.guessedLetters.has('U')).toBe(true);
            expect(game.guessedLetters.has('Ú')).toBe(true);
        });

        test('C revela C, Ç', () => {
            game.startGame('AÇÚCAR', 'Alimentos', 'Doce');
            game.guessLetter('C');
            expect(game.guessedLetters.has('C')).toBe(true);
            expect(game.guessedLetters.has('Ç')).toBe(true);
        });

        test('circunflexo Â é revelado via A', () => {
            game.startGame('AVALIAÇÃO', 'Escola', 'Resultado de teste');
            game.guessLetter('A');
            expect(game.guessedLetters.has('Â')).toBe(true);
        });

        test('circunflexo Ê é revelado via E', () => {
            game.startGame('COMPÊNDIO', 'Livro', 'Resumo');
            game.guessLetter('E');
            expect(game.guessedLetters.has('Ê')).toBe(true);
        });

        test('circunflexo Ô é revelado via O', () => {
            game.startGame('ÔNIBUS', 'Transporte', 'Veículo público');
            game.guessLetter('O');
            expect(game.guessedLetters.has('Ô')).toBe(true);
        });
    });

    // =========================================================
    // 4. Marcação de Letras
    // =========================================================
    describe('Sistema de Marcação', () => {
        beforeEach(() => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
        });

        test('marca uma letra', () => {
            expect(game.toggleMarkLetter('X')).toBe(true);
            expect(game.markedLetters.has('X')).toBe(true);
        });

        test('desmarca uma letra marcada', () => {
            game.toggleMarkLetter('X');
            expect(game.toggleMarkLetter('X')).toBe(false);
            expect(game.markedLetters.has('X')).toBe(false);
        });

        test('não marca uma letra já adivinhada', () => {
            game.guessLetter('C');
            expect(game.toggleMarkLetter('C')).toBe(false);
        });
    });

    // =========================================================
    // 5. Vitória
    // =========================================================
    describe('Verificação de Vitória', () => {
        test('detecta vitória com todas as letras adivinhadas', () => {
            game.startGame('GATO', 'Animais', 'Felino');
            game.guessLetter('G');
            game.guessLetter('A');
            game.guessLetter('T');
            game.guessLetter('O');
            expect(game.gameWon).toBe(true);
            expect(game.gameActive).toBe(false);
        });

        test('detecta vitória com acentos', () => {
            game.startGame('CAFÉ', 'Bebidas', 'Quente');
            game.guessLetter('C');
            game.guessLetter('A');
            game.guessLetter('F');
            game.guessLetter('E');
            expect(game.gameWon).toBe(true);
        });

        test('detecta vitória com números (revelados automaticamente)', () => {
            game.startGame('FIFA24', 'Jogos', 'Futebol');
            game.guessLetter('F');
            game.guessLetter('I');
            game.guessLetter('A');
            expect(game.gameWon).toBe(true);
        });

        test('detecta vitória com hífens', () => {
            game.startGame('PÉ-CHATA', 'Termos', 'Pé sem arco');
            game.guessLetter('P');
            game.guessLetter('E');
            game.guessLetter('C');
            game.guessLetter('H');
            game.guessLetter('A');
            game.guessLetter('T');
            expect(game.gameWon).toBe(true);
        });

        test('detecta vitória com circunflexo (Â)', () => {
            game.startGame('AVALIAÇÃO', 'Escola', 'Resultado');
            game.guessLetter('A');
            game.guessLetter('V');
            game.guessLetter('L');
            game.guessLetter('I');
            game.guessLetter('C');
            game.guessLetter('O');
            game.guessLetter('N');
            expect(game.gameWon).toBe(true);
        });

        test('detecta vitória com circunflexo (Ê)', () => {
            game.startGame('COMPÊNDIO', 'Livro', 'Resumo');
            game.guessLetter('C');
            game.guessLetter('O');
            game.guessLetter('M');
            game.guessLetter('P');
            game.guessLetter('E');
            game.guessLetter('N');
            game.guessLetter('D');
            game.guessLetter('I');
            expect(game.gameWon).toBe(true);
        });

        test('detecta vitória com circunflexo (Ô)', () => {
            game.startGame('ÔNIBUS', 'Transporte', 'Veículo');
            game.guessLetter('O');
            game.guessLetter('N');
            game.guessLetter('I');
            game.guessLetter('B');
            game.guessLetter('U');
            game.guessLetter('S');
            expect(game.gameWon).toBe(true);
        });

        test('não detecta vitória se faltam letras', () => {
            game.startGame('CACHORRO', 'Animais', 'Amigo');
            game.guessLetter('C');
            game.guessLetter('A');
            expect(game.gameWon).toBe(false);
            expect(game.gameActive).toBe(true);
        });
    });

    // =========================================================
    // 6. Derrota
    // =========================================================
    describe('Verificação de Derrota', () => {
        beforeEach(() => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
        });

        test('detecta derrota após 6 erros', () => {
            game.guessLetter('X');
            game.guessLetter('Y');
            game.guessLetter('Z');
            game.guessLetter('W');
            game.guessLetter('K');
            game.guessLetter('J');
            expect(game.currentErrors).toBe(6);
            expect(game.gameLost).toBe(true);
            expect(game.gameActive).toBe(false);
        });

        test('não permite continuar jogando após derrota', () => {
            game.guessLetter('X');
            game.guessLetter('Y');
            game.guessLetter('Z');
            game.guessLetter('W');
            game.guessLetter('K');
            game.guessLetter('J');
            expect(game.guessLetter('C')).toBe(false);
        });
    });

    // =========================================================
    // 7. Sistema de Dicas
    // =========================================================
    describe('Sistema de Dicas', () => {
        beforeEach(() => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
        });

        test('ativa dica após 5 erros (última rodada)', () => {
            expect(game.hintShown).toBe(false);
            game.guessLetter('X');
            game.guessLetter('Y');
            game.guessLetter('Z');
            game.guessLetter('W');
            game.guessLetter('K');
            expect(game.currentErrors).toBe(5);
            expect(game.hintShown).toBe(true);
        });

        test('não ativa dica antes de 5 erros', () => {
            game.guessLetter('X');
            game.guessLetter('Y');
            game.guessLetter('Z');
            game.guessLetter('W');
            expect(game.currentErrors).toBe(4);
            expect(game.hintShown).toBe(false);
        });
    });

    // =========================================================
    // 8. Display da Palavra
    // =========================================================
    describe('Display da Palavra', () => {
        test('mostra underscores para letras não adivinhadas', () => {
            game.startGame('GATO', 'Animais', 'Felino');
            expect(game.getWordDisplay()).toBe('____');
        });

        test('revela letras adivinhadas', () => {
            game.startGame('GATO', 'Animais', 'Felino');
            game.guessLetter('G');
            game.guessLetter('A');
            expect(game.getWordDisplay()).toBe('GA__');
        });

        test('mantém espaços visíveis', () => {
            game.startGame('RIO GRANDE', 'Geografia', 'Estado');
            expect(game.getWordDisplay()).toBe('___ ______');
        });

        test('mantém hífens visíveis', () => {
            game.startGame('GUARDA-CHUVA', 'Objetos', 'Para chuva');
            expect(game.getWordDisplay()).toBe('______-_____');
        });

        test('revela números automaticamente', () => {
            game.startGame('FIFA24', 'Jogos', 'Futebol');
            expect(game.getWordDisplay()).toBe('____24');
        });
    });

    // =========================================================
    // 9. Estatísticas
    // =========================================================
    describe('Estatísticas do Jogo', () => {
        beforeEach(() => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
        });

        test('retorna estatísticas corretas', () => {
            game.guessLetter('C');
            game.guessLetter('X');
            const stats = game.getStats();
            expect(stats.errorsLeft).toBe(5);
            expect(stats.currentErrors).toBe(1);
            expect(stats.maxErrors).toBe(6);
            expect(stats.wrongLetters).toContain('X');
        });

        test('conta tentativas totais', () => {
            game.guessLetter('C');
            game.guessLetter('A');
            game.guessLetter('X');
            expect(game.getStats().totalAttempts).toBeGreaterThan(0);
        });

        test('lista letras erradas', () => {
            game.guessLetter('X');
            game.guessLetter('Y');
            game.guessLetter('Z');
            expect(game.getStats().wrongLetters).toEqual(['X', 'Y', 'Z']);
        });
    });

    // =========================================================
    // 10. Reset
    // =========================================================
    describe('Reset do Jogo', () => {
        test('reseta todas as variáveis', () => {
            game.startGame('CACHORRO', 'Animais', 'Melhor amigo do homem');
            game.guessLetter('C');
            game.guessLetter('X');
            game.reset();

            expect(game.secretWord).toBe('');
            expect(game.theme).toBe('');
            expect(game.hint).toBe('');
            expect(game.guessedLetters.size).toBe(0);
            expect(game.wrongLetters.size).toBe(0);
            expect(game.currentErrors).toBe(0);
            expect(game.gameActive).toBe(false);
            expect(game.gameWon).toBe(false);
            expect(game.gameLost).toBe(false);
        });
    });
});
