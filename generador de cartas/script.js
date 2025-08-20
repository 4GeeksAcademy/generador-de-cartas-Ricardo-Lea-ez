
function generateCard() {
    const suits = ['heart', 'diamond', 'spade', 'club'];
    const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    // Generar un palo aleatorio
    const randomSuitIndex = Math.floor(Math.random() * suits.length);
    const suit = suits[randomSuitIndex];

    // Generar un valor aleatorio
    const randomValueIndex = Math.floor(Math.random() * values.length);
    const value = values[randomValueIndex];

    // Actualizar el contenido de la carta
    const cardDiv = document.getElementById('card');
    cardDiv.className = `card ${suit}`; // Aplicar la clase del palo
    cardDiv.setAttribute('data-value', value); // Establecer el valor de la carta
    cardDiv.innerHTML = getSuitSymbol(suit); // Mostrar el símbolo del palo
}

// Función para obtener el símbolo del palo
function getSuitSymbol(suit) {
    switch (suit) {
        case 'heart':
            return '♥';
        case 'diamond':
            return '♦';
        case 'spade':
            return '♠';
        case 'club':
            return '♣';
        default:
            return '';
    }
}

// Generar una nueva carta cada 10 segundos
setInterval(generateCard, 10000);

function setCardSize() {
    const width = document.getElementById('width').value;
    const height = document.getElementById('height').value;
    const cardDiv = document.getElementById('card');
    cardDiv.style.width = width + 'px';
    cardDiv.style.height = height + 'px';
}
