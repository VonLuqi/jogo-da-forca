# 🎮 Jogo da Forca

Jogo da Forca interativo feito com HTML, CSS e JavaScript puro.

## Funcionalidades

- Teclado virtual com letras e números
- Tratamento inteligente de acentos (A revela Á, Ã, Â, etc.)
- Suporte a palavras compostas (hífens e espaços)
- Sistema de dicas (aparece na última tentativa)
- Marcação de letras com botão direito
- Efeitos sonoros e animações
- Desenho do boneco no Canvas
- Interface responsiva

## Estrutura do Projeto

```
├── css/
│   └── style.css            # Estilos do jogo
├── js/
│   ├── HangmanGame.js       # Lógica pura do jogo (sem DOM)
│   ├── HangmanCanvas.js     # Desenho do boneco no canvas
│   ├── AudioManager.js      # Efeitos sonoros
│   └── app.js               # Controlador da interface
├── tests/
│   └── HangmanGame.test.js  # Testes automatizados (Jest)
├── index.html               # Página principal
├── package.json
└── README.md
```

## Como Jogar

Abra `index.html` no navegador, preencha a palavra secreta, o tema e a dica, e clique em "Começar Jogo".

## Testes

```bash
npm install
npm test
```

- **HTML5** - Estrutura
- **CSS3** - Estilização e animações
- **JavaScript ES6+** - Lógica do jogo
- **Jest** - Framework de testes
- **Canvas API** - Desenho do boneco
- **Web Audio API** - Efeitos sonoros

## 🎯 Próximos Passos

1. Abra `demo_testes.html` para ver os testes em ação
2. Jogue o jogo em `jogo_da_forca.html`
3. Instale Node.js e execute `npm test` para testes profissionais
4. Leia `TESTES.md` para entender cada teste

## 📞 Suporte

- Problemas com instalação: Veja [INSTALACAO.md](INSTALACAO.md)
- Dúvidas sobre testes: Veja [TESTES.md](TESTES.md)
- Demonstração visual: Abra [demo_testes.html](demo_testes.html)

---

**Desenvolvido com ❤️ e testado com 🧪**

🎮 **Bom jogo e bons testes!**
