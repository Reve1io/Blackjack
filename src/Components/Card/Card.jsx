import Typography from "@mui/material/Typography";
import {Card, CardContent} from "@mui/material";

export default function RenderCard ({ card }) {
    if (!card || typeof card !== "string")
        return (
            <>
                <Typography variant="h5" component="div">
                    Нету карт :(
                </Typography>
            </>
        )

    const parts = card.split('of');
    const value = parts[0] || 'unknown';
    const suit = parts[1] || 'unknown';

    const getSuitSymbol = (suit) => {
        switch (suit) {
            case "Spades": return '♠';
            case "Hearts": return '♥';
            case "Diamonds": return '♦';
            case "Clubs": return '♣';
            default: return suit;
        }
    };

    return (
        <>
            <Card>
                <CardContent component="div">
                    <Typography>
                        {value}
                    </Typography>
                    <Typography>
                        {getSuitSymbol(suit)}
                    </Typography>
                </CardContent>
            </Card>
        </>
    )
}