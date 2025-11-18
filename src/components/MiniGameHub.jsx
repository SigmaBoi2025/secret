// src/components/MiniGameHub.jsx
import styled from 'styled-components';
import MiniGameBox from './MiniGameBox';

// --- Styled Components ---

const GameHubWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  max-width: 72rem;
  margin-left: auto;
  margin-right: auto;
  padding: 4rem 1rem;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 2.5rem;
  color: #ec4899; /* pink-600 */
  padding-top: 1rem;
`;

// --- Component Chính ---

const MiniGameHub = ({ gamesData, unlockedGames, onGameSolved }) => {
  return (
    <>
      <Title>
        🎁 Mở Khóa Kho Báu Ký Ức 🔑
      </Title>
      <GameHubWrapper>
        {gamesData.map(game => (
          <MiniGameBox
            key={game.id}
            gameId={game.id}
            title={game.title}
            solvedImage={game.solvedImage}
            isUnlocked={unlockedGames.includes(game.id)}
            onSolve={onGameSolved} // Truyền hàm mở khóa xuống
          />
        ))}
      </GameHubWrapper>
    </>
  );
};

export default MiniGameHub;