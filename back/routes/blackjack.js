const express = require('express');
const router = express.Router();
const { drawCard } = require('../utils/randomGenerator');

// Route pour commencer une nouvelle partie de blackjack
router.post('/new-game', (req, res) => {
    const playerCard = drawCard();
    
    res.json({
        success: true,
        playerCard: playerCard,
        playerScore: playerCard
    });
});

// Route pour tirer une carte pour le joueur
router.post('/player-draw', (req, res) => {
    const { currentScore } = req.body;
    
    if (currentScore >= 21) {
        return res.status(400).json({
            success: false,
            message: 'Vous ne pouvez plus tirer de carte'
        });
    }
    
    const card = drawCard();
    
    res.json({
        success: true,
        card: card
    });
});

// Route pour faire jouer l'ordinateur
router.post('/computer-play', (req, res) => {
    const { playerScore } = req.body;
    
    let computerScore = 0;
    const computerCards = [];
    
    // L'ordinateur continue de tirer jusqu'à atteindre 16 ou plus
    while (computerScore < 16) {
        const card = drawCard();
        computerCards.push(card);
        computerScore += card;
    }
    
    res.json({
        success: true,
        computerScore: computerScore,
        computerCards: computerCards
    });
});

module.exports = router;

