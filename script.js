document.addEventListener('DOMContentLoaded', () => {
    // Game State
    let state = {
        playerScore: 0,
        computerScore: 0,
        draws: 0,
        isAnimating: false
    };

    const EMOJI_MAP = {
        rock: '✊',
        paper: '✋',
        scissors: '✌️'
    };

    const CHOICES = ['rock', 'paper', 'scissors'];

    // DOM Elements
    const playerDisplay = document.getElementById('player-display');
    const computerDisplay = document.getElementById('computer-display');
    const playerScoreEl = document.getElementById('player-score');
    const computerScoreEl = document.getElementById('computer-score');
    const drawScoreEl = document.getElementById('draw-score');
    const resultMessage = document.getElementById('result-message');
    const choiceButtons = document.querySelectorAll('.choice-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Initialization
    function init() {
        choiceButtons.forEach(btn => {
            btn.addEventListener('click', () => handleChoice(btn.dataset.choice));
        });
        resetBtn.addEventListener('click', resetGame);
    }

    // Main Game Logic
    function handleChoice(playerChoice) {
        if (state.isAnimating) return;
        
        state.isAnimating = true;
        disableButtons(true);

        const computerChoice = getComputerChoice();
        
        // Remove previous winner/loser classes
        playerDisplay.className = 'choice-display';
        computerDisplay.className = 'choice-display';
        
        // Setup initial display styles
        playerDisplay.style.borderColor = '';
        computerDisplay.style.borderColor = '';
        playerDisplay.style.boxShadow = '';
        computerDisplay.style.boxShadow = '';
        
        // Animation sequence
        animateBattle(playerChoice, computerChoice, () => {
            const result = determineWinner(playerChoice, computerChoice);
            updateScores(result);
            announceResult(result, playerChoice, computerChoice);
            
            setTimeout(() => {
                state.isAnimating = false;
                disableButtons(false);
            }, 500);
        });
    }

    function getComputerChoice() {
        const randomIndex = Math.floor(Math.random() * 3);
        return CHOICES[randomIndex];
    }

    function determineWinner(player, computer) {
        if (player === computer) return 'draw';
        
        const winConditions = {
            rock: 'scissors',
            paper: 'rock',
            scissors: 'paper'
        };

        return winConditions[player] === computer ? 'win' : 'lose';
    }

    function animateBattle(playerChoice, computerChoice, callback) {
        // Reset to rock placeholder during shake
        resultMessage.textContent = 'Rock...';
        resultMessage.style.color = 'var(--text-main)';
        playerDisplay.innerHTML = '<div class="icon-placeholder">✊</div>';
        computerDisplay.innerHTML = '<div class="icon-placeholder">✊</div>';
        
        // Add shake animation
        playerDisplay.classList.add('shake');
        computerDisplay.classList.add('shake');

        // Text intervals
        setTimeout(() => resultMessage.textContent = 'Paper...', 400);
        setTimeout(() => resultMessage.textContent = 'Scissors...', 800);
        setTimeout(() => resultMessage.textContent = 'Shoot!', 1200);
        
        setTimeout(() => {
            // Remove shake animation
            playerDisplay.classList.remove('shake');
            computerDisplay.classList.remove('shake');
            
            // Set final emojis
            playerDisplay.innerHTML = `<div>${EMOJI_MAP[playerChoice]}</div>`;
            computerDisplay.innerHTML = `<div>${EMOJI_MAP[computerChoice]}</div>`;
            
            // Pop effect
            playerDisplay.classList.add('pop');
            computerDisplay.classList.add('pop');
            
            setTimeout(() => {
                playerDisplay.classList.remove('pop');
                computerDisplay.classList.remove('pop');
                callback();
            }, 300);
            
        }, 1200);
    }

    function updateScores(result) {
        if (result === 'win') {
            state.playerScore++;
            animateScore(playerScoreEl, state.playerScore);
        } else if (result === 'lose') {
            state.computerScore++;
            animateScore(computerScoreEl, state.computerScore);
        } else {
            state.draws++;
            animateScore(drawScoreEl, state.draws);
        }
    }

    function animateScore(element, newValue) {
        element.style.transform = 'scale(1.5)';
        element.style.color = '#fff';
        setTimeout(() => {
            element.textContent = newValue;
            element.style.transform = 'scale(1)';
            element.style.color = '';
        }, 150);
    }

    function announceResult(result, playerChoice, computerChoice) {
        if (result === 'win') {
            resultMessage.textContent = 'You Win! 🎉';
            resultMessage.style.color = 'var(--win-color)';
            playerDisplay.classList.add('winner');
            computerDisplay.classList.add('loser');
        } else if (result === 'lose') {
            resultMessage.textContent = 'Computer Wins 🤖';
            resultMessage.style.color = 'var(--lose-color)';
            computerDisplay.classList.add('winner');
            playerDisplay.classList.add('loser');
        } else {
            resultMessage.textContent = 'It\'s a Draw! 🤝';
            resultMessage.style.color = 'var(--draw-color)';
            playerDisplay.classList.add('winner');
            computerDisplay.classList.add('winner');
            playerDisplay.style.borderColor = 'var(--draw-color)';
            computerDisplay.style.borderColor = 'var(--draw-color)';
            playerDisplay.style.boxShadow = '0 0 30px rgba(245, 158, 11, 0.3)';
            computerDisplay.style.boxShadow = '0 0 30px rgba(245, 158, 11, 0.3)';
        }
    }

    function disableButtons(disabled) {
        choiceButtons.forEach(btn => {
            btn.disabled = disabled;
        });
    }

    function resetGame() {
        state = {
            playerScore: 0,
            computerScore: 0,
            draws: 0,
            isAnimating: false
        };

        playerScoreEl.textContent = '0';
        computerScoreEl.textContent = '0';
        drawScoreEl.textContent = '0';
        
        playerDisplay.innerHTML = '<div class="icon-placeholder">?</div>';
        computerDisplay.innerHTML = '<div class="icon-placeholder">?</div>';
        playerDisplay.className = 'choice-display';
        computerDisplay.className = 'choice-display';
        
        resultMessage.textContent = 'Let the battle begin!';
        resultMessage.style.color = 'var(--text-main)';
        
        playerDisplay.style.borderColor = '';
        computerDisplay.style.borderColor = '';
        playerDisplay.style.boxShadow = '';
        computerDisplay.style.boxShadow = '';
    }

    // Launch
    init();
});
