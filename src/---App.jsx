import React, { useState } from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from "@mui/material/Typography";

export default function CreatePokerPage () {
    const [userPlayer, setUserPlayer] = useState({
        handle: 'Player',
        score: 0,
        cards: []
    });
    const [gameStarted, setGameStarted] = useState(false);

    const suits = ["Spades", "Hearts", "Diamonds", "Clubs"];
    const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

    const shuffleCardsDesk = () => {
        const deck = []
        for (const suit of suits) {
            for (const value of values) {
                deck.push(`${value} of ${suit}`)
            }
        }

        const randomCards = deck[Math.floor(Math.random() * deck.length)];

        if (randomCards) {
            console.log(`случайная карта: ${randomCards}`);
            return randomCards;
        } else {
            let defaultCard = 'A of Spades';
            console.log('Была достанута карта по умолчанию');
            return defaultCard;
        }
        setGameStarted(true);
    }

    const startGame = () => {
        const firstCard = shuffleCardsDesk();
        setUserPlayer({
            handle: 'Player',
            score: 0,
            cards: [firstCard]
        })
    }

    const getMoreCards = () => {
        const newCard = shuffleCardsDesk();
        setUserPlayer(prevState => ({
            ...prevState,
            cards: [...prevState.cards, newCard]
        }));
    }

    const stopGame = () => {
        const cardArr = userPlayer.cards;
        const splitCards = cardArr.map(card => {
            return card.split('of')
        })
        console.log(splitCards);

        /*const allValue = splitCards.map(firstValue => firstValue[0]);
        const appropriation = allValue.map(value => {
            while(value) {
                case 'J' : return 2;
                case 'D' : return 3;

            }
        })*/
    }

    return (
        <Container>
            <Box>
                { userPlayer.cards.map((card, i) => (
                    <Typography component="h1" variant="h5" key={i}>
                        Карты: {card || 'не начато'}
                    </Typography>
                ))
                }
            </Box>
            <Box>
                <ButtonGroup variant="contained" aria-label="Basic button group">
                    { (gameStarted === false) ? (
                        <>
                            <Button onClick={getMoreCards}>More</Button>
                            <Button onClick={stopGame}>Stop</Button>
                            <Button>Reset</Button>
                        </>
                    ) : (
                        <Button onClick={startGame}>Start</Button>
                    )
                    }
                </ButtonGroup>
            </Box>
        </Container>
    )
}