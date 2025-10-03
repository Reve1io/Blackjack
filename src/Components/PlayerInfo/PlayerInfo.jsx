import CalculateScore from '/src/utils/gameLogic.jsx';

export default function PlayerInfo({ userPlayer }) {
    const currentScore = CalculateScore(userPlayer.cards);
    return (
        <>

        </>
    )
}