const express = require('express');
const cors = require('cors');
const blackjackRoutes = require('./routes/blackjack');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route pour recevoir les données du formulaire
app.post('/api/submit-form', (req, res) => {
    const { pseudo, age, email, password, confirmPassword } = req.body;
    
    // Fonction de validation email
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };
    
    // Validation de l'email
    if (!email || !validateEmail(email)) {
        return res.status(400).json({ 
            success: false,
            message: 'Veuillez entrer une adresse email valide'
        });
    }
    
    // Validation du mot de passe
    if (!password || password.length < 6) {
        return res.status(400).json({ 
            success: false,
            message: 'Le mot de passe doit contenir au moins 6 caractères'
        });
    }
    
    // Validation de la correspondance des mots de passe
    if (password !== confirmPassword) {
        return res.status(400).json({ 
            success: false,
            message: 'Les mots de passe ne correspondent pas'
        });
    }
    
    console.log('Données reçues:', { pseudo, age, email, password });
    
    // Ici vous pouvez ajouter la logique pour sauvegarder en base de données
    // Pour l'instant, on renvoie juste une confirmation
    
    res.json({ 
        success: true, 
        message: 'Formulaire soumis avec succès',
        data: { pseudo, age, email, password: '***' } // On ne renvoie jamais le mot de passe
    });
});

// Routes du blackjack
app.use('/api/blackjack', blackjackRoutes);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});

