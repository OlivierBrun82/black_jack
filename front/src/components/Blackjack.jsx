import { useState } from 'react'
import './Blackjack.css'

const API_URL = 'http://localhost:3000/api/blackjack'

function Blackjack() {
    const [playerScore, setPlayerScore] = useState(0)
    const [computerScore, setComputerScore] = useState(0)
    const [gameStatus, setGameStatus] = useState('playing')
    const [playerCards, setPlayerCards] = useState([])
    const [computerCards, setComputerCards] = useState([])
    const [isPlayerTurn, setIsPlayerTurn] = useState(true)
    const [message, setMessage] = useState('')
    const [gameStarted, setGameStarted] = useState(false)

    const startNewGame = async () => {
        try {
            const response = await fetch(`${API_URL}/new-game`, { method: 'POST' })
            const data = await response.json()
            
            if (data.success) {
                setPlayerScore(data.playerScore)
                setComputerScore(0)
                setGameStatus('playing')
                setPlayerCards([data.playerCard])
                setComputerCards([])
                setIsPlayerTurn(true)
                setMessage('Nouvelle partie commencée! Votre tour.')
                setGameStarted(true)
            }
        } catch (error) {
            setMessage('Erreur lors du démarrage de la partie')
        }
    }

    const playerDraw = async () => {
        if (!isPlayerTurn || gameStatus !== 'playing') return

        try {
            const response = await fetch(`${API_URL}/player-draw`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentScore: playerScore })
            })
            const data = await response.json()
            
            if (data.success) {
                const newScore = playerScore + data.card
                setPlayerScore(newScore)
                setPlayerCards([...playerCards, data.card])
                
                if (newScore > 21) {
                    setGameStatus('computerWon')
                    setMessage('Vous avez dépassé 21! L\'ordinateur gagne.')
                    setIsPlayerTurn(false)
                } else if (newScore === 21) {
                    setMessage('Blackjack! Cliquez sur "Passer mon tour" pour terminer.')
                } else {
                    setMessage(`Vous avez tiré ${data.card}. Total: ${newScore}`)
                }
            }
        } catch (error) {
            setMessage('Erreur lors du tirage')
        }
    }

    const passTurn = () => {
        if (!isPlayerTurn || gameStatus !== 'playing') return
        setIsPlayerTurn(false)
        setMessage('Tour de l\'ordinateur...')
        playComputerTurn(playerScore)
    }

    const determineWinner = (playerScore, computerScore) => {
        if (computerScore > 21) return { winner: 'playerWon', message: 'L\'ordinateur a dépassé 21! Vous gagnez!' }
        if (playerScore > 21) return { winner: 'computerWon', message: `Vous avez dépassé 21 avec ${playerScore}! L'ordinateur gagne.` }
        if (computerScore > playerScore) return { winner: 'computerWon', message: `L'ordinateur gagne avec ${computerScore} contre ${playerScore}!` }
        if (computerScore === playerScore) return { winner: 'draw', message: `Égalité! ${computerScore} partout.` }
        return { winner: 'playerWon', message: `Vous gagnez avec ${playerScore} contre ${computerScore}!` }
    }

    const playComputerTurn = async (playerFinalScore) => {
        try {
            const response = await fetch(`${API_URL}/computer-play`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ playerScore: playerFinalScore })
            })
            const data = await response.json()
            
            if (data.success) {
                setComputerScore(data.computerScore)
                setComputerCards(data.computerCards)
                
                const result = determineWinner(playerFinalScore, data.computerScore)
                setGameStatus(result.winner)
                setMessage(result.message)
            }
        } catch (error) {
            setMessage('Erreur lors du tour de l\'ordinateur')
        }
    }

    const showControls = isPlayerTurn && gameStatus === 'playing'
    const showNewGameButton = !gameStarted || gameStatus !== 'playing'

    return (
        <div className="blackjack-container">
            <h1>Blackjack</h1>
            
            {showNewGameButton && (
                <button className="btn btn-primary" onClick={startNewGame}>
                    Nouvelle Partie
                </button>
            )}

            {gameStarted && (
                <>
                    <div className="game-board">
                        <div className="player-section">
                            <h2>Votre Main</h2>
                            <div className="score">Score: {playerScore}</div>
                            <div className="cards">
                                {playerCards.map((card, index) => (
                                    <span key={index} className="card">{card}</span>
                                ))}
                            </div>
                        </div>

                        <div className="computer-section">
                            <h2>Ordinateur</h2>
                            <div className="score">Score: {computerScore}</div>
                            <div className="cards">
                                {computerCards.map((card, index) => (
                                    <span key={index} className="card">{card}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {showControls && (
                        <div className="controls">
                            <button 
                                className="btn btn-draw" 
                                onClick={playerDraw}
                                disabled={playerScore >= 21}
                            >
                                Tirer une carte
                            </button>
                            <button className="btn btn-pass" onClick={passTurn}>
                                Passer mon tour
                            </button>
                        </div>
                    )}

                    {message && <div className="message">{message}</div>}
                </>
            )}
        </div>
    )
}

export default Blackjack


