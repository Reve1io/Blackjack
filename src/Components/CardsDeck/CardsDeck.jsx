import Card from '/src/Components/Card/Card.jsx';

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function RenderCardsDeck ({ cards }) {
    if (cards.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6" color="text.secondary">
                    Карты не разданы
                </Typography>
            </Box>
        );
    }
    return (
        <>
            <Box>
                {cards.map((card, i) => (
                    <Card
                        key={`card-${i}-${card}`}
                        card={card}
                        i={i}
                    />
                ))}
            </Box>
        </>
    )
}