// src/components/MiniGameBox.jsx
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useState } from 'react'; // Tạm thời để mô phỏng mở khóa

// --- Styled Components ---

const BoxWrapper = styled(motion.div)`
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  color: white;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 16rem;
  border: 4px solid ${props => props.$isUnlocked ? '#6ee7b7' : 'transparent'};
`;

const UnlockedImage = styled.img`
  margin-top: 1rem;
  border-radius: 0.5rem;
  margin-left: auto;
  margin-right: auto;
  width: 6rem;
  height: 6rem;
  object-fit: cover;
`;

// --- Component Chính ---

const MiniGameBox = ({ gameId, title, solvedImage, isUnlocked, onSolve }) => {
  const boxColor = isUnlocked ? '#10b981' : '#ef4444'; // green-500 vs red-500

  // Tạm thời dùng state để mô phỏng bấm vào ô (Sẽ thay bằng logic game sau)
  const [isAttempting, setIsAttempting] = useState(false);

  // Xử lý khi bấm vào ô game
  const handleClick = () => {
    if (!isUnlocked) {
      setIsAttempting(true);
      // --- Tạm thời: Tự động mở khóa sau 1 giây ---
      // Sau này sẽ thay bằng logic thắng/thua của Mini Game
      setTimeout(() => {
        onSolve(gameId);
        setIsAttempting(false);
      }, 1000);
      // ---------------------------------------------
    }
  };

  return (
    <BoxWrapper
      $isUnlocked={isUnlocked}
      style={{ backgroundColor: boxColor }}
      onClick={handleClick}
      whileHover={{ scale: isUnlocked ? 1 : 1.05 }} // Không zoom khi đã mở khóa
      whileTap={{ scale: isUnlocked ? 1 : 0.95 }}
      // Hiệu ứng Fade-in và Scale up khi component được render
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span style={{ fontSize: '1.875rem', fontWeight: '800' }}>{gameId}</span>
      <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '0.5rem' }}>{title}</h3>

      {isUnlocked ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p style={{ fontWeight: '600' }}>ĐÃ MỞ KHÓA! 🎉</p>
          <UnlockedImage src={solvedImage} alt={`Ảnh số ${gameId}`} />
        </motion.div>
      ) : (
        <p style={{ fontWeight: '600' }}>
          {isAttempting ? 'Đang xử lý...' : 'Bấm để chơi và mở khóa!'}
        </p>
      )}
    </BoxWrapper>
  );
};

export default MiniGameBox;