import './App.css'
import React, {useState} from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";

import CardsDeck from '/src/Components/CardsDeck/CardsDeck.jsx';

import {CalculateScore, getRandomCard} from "/src/utils/gameLogic.jsx";
import {GameControl} from "./Components/GameControl/GameControl.jsx";

function App() {
    const [userPlayer, setUserPlayer] = useState({
        handle: 'Player',
        score: 0,
        cards: []
    });
    const [gameStarted, setGameStarted] = useState(false);

    const startGame = () => {
        const firstCard = getRandomCard();
        setUserPlayer({
            handle: 'Player',
            score: 0,
            cards: [firstCard]
        })
        setGameStarted(true);
    }

    const getMoreCards = () => {
        if (userPlayer.cards.length > 3) alert("Вы не можете взять больше 4 карт!");

        const newCard = getRandomCard();
        setUserPlayer(prevState => ({
            ...prevState,
            cards: [...prevState.cards, newCard]
        }));
    }

    const stopGame = () => {
        CalculateScore();
    }


  return (
      <Container>
          <Box>
                <CardsDeck cards={userPlayer.cards} />
          </Box>
          <GameControl
              gameStarted={gameStarted}
              onStartGame={startGame}
              onGetMoreCards={getMoreCards}
              onStopGame={stopGame}
              //onResetGame={resetGame}
          />
      </Container>
  )
}

export default App
