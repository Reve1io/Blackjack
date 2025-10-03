import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";

export function GameControl(
    {
        gameStarted,
        onStartGame,
        onStopGame,
        onGetMoreCards
    }) {

    return (
        <>
            <Typography>Контроль</Typography>
            <Box>
                <ButtonGroup variant="contained" aria-label="Basic button group">
                    {(gameStarted == true) ? (
                        <>
                            <Button onClick={onGetMoreCards}>More</Button>
                            <Button onClick={onStopGame}>Stop</Button>
                            <Button>Reset</Button>
                        </>
                    ) : (
                        <Button onClick={onStartGame}>Start</Button>
                    )
                    }
                </ButtonGroup>
            </Box>
        </>
    )
}