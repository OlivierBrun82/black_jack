// Génère un nombre aléatoire entre min et max
// min = valeur minimale (par défaut: 1)
// max = valeur maximale (par défaut: 11)
// Exemple: generateRandomNumber(1, 10) peut retourner 1, 2, 3, ..., ou 10
const generateRandomNumber = (min = 1, max = 11) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Génère une carte de blackjack (un nombre entre 1 et 11)
// Exemple: drawCard() peut retourner 1, 2, 3, ..., ou 11
const drawCard = () => {
    return generateRandomNumber(1, 11);
};

module.exports = {
    generateRandomNumber,
    drawCard
};

