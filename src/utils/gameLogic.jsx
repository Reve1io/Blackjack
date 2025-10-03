export const suits = ["Spades", "Hearts", "Diamonds", "Clubs"];
export const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

/*export const cardValues = {
    '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
    'J': 2, 'Q': 10, 'K': 10, 'A': 11
};*/

export const shuffleCardsDesk = () => {
    const deck = []
    for (const suit of suits) {
        for (const value of values) {
            deck.push(`${value} of ${suit}`)
        }
    }
    return deck;
}

export const getRandomCard = () => {
    const deck = shuffleCardsDesk();

    if (!deck || deck.length === 0) {
        console.log('Колода пуста')
        return 'A of Spades';
    }
    const randomCards = Math.floor(Math.random() * deck.length);

    if (randomCards) {
        console.log(`случайная карта: ${randomCards}`);
        return deck[randomCards];
    } else {
        let defaultCard = 'A of Spades';
        console.log('Была достанута карта по умолчанию');
        return deck[defaultCard];
    }
}

export const CalculateScore = (cards = []) => {
    if (!Array.isArray(cards)) {
        console.warn('calculateScore: ожидался массив карт, получено:', typeof cards);
        return 0;
    }

    return cards.reduce((total, card, index) => {
        if (!card) {
            console.warn(`calculateScore: карта с индексом ${index} пустая`);
            return total;
        }

        const cardValue = typeof card === 'string' ? card.split('of') : String(card);
        const points = cardValue.split[cardValue];

        if (points === undefined) {
            console.warn(`calculateScore: неизвестное значение карты: "${cardValue}"`);
            return total;
        }

        return total + points;
    }, 0);
}
