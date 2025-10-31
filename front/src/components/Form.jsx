import { useState } from 'react'
import './Form.css'

function Form() {

    const [pseudo, setPseudo] = useState('')
    const [age, setAge] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setMessage('')
        
        // Validation de l'email
        if (!validateEmail(email)) {
            setError('Veuillez entrer une adresse email valide')
            return
        }
        
        // Validation du mot de passe
        if (password.length < 6) {
            setError('Le mot de passe doit contenir au moins 6 caractères')
            return
        }
        
        // Validation de la correspondance des mots de passe
        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas')
            return
        }
        
        try {
            const response = await fetch('http://localhost:3000/api/submit-form', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    pseudo,
                    age,
                    email,
                    password,
                    confirmPassword
                })
            })

            // Vérification du statut HTTP
            if (response.status === 404) {
                setError('La ressource demandée est introuvable (404)')
                return
            }

            if (!response.ok) {
                setError(`Erreur HTTP: ${response.status}`)
                return
            }

            const data = await response.json()
            
            if (data.success) {
                setMessage('Formulaire envoyé avec succès!')
                // Réinitialiser le formulaire
                setPseudo('')
                setAge('')
                setEmail('')
                setPassword('')
                setConfirmPassword('')
            } else {
                setError(data.message || 'Erreur lors de l\'envoi du formulaire')
            }
        } catch (error) {
            setError('Erreur lors de l\'envoi du formulaire')
            console.error('Erreur:', error)
        }
    }

    return (
        <div className="form-container">
            <div className="form-wrapper">
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Pseudo" 
                        value={pseudo}
                        onChange={(e) => setPseudo(e.target.value)}
                        required
                    />
                    <input 
                        type="number" 
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        required
                    />
                    <input 
                        type="email" 
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Mot de Passe (min. 6 caractères)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Confirmer le Mot de Passe"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        minLength={6}
                        required
                    />
                    <button type="submit">Envoyer</button>
                </form>
                <div className="messages-container">
                    {error && <p className="error-message">{error}</p>}
                    {message && <p className="success-message">{message}</p>}
                </div>
            </div>
        </div>
    )
}

export default Form