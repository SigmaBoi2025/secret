// src/App.jsx
import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import useLocalStorage from './hooks/useLocalStorage';
import WelcomeScreen from './components/WelcomeScreen';
import MiniGameHub from './components/MiniGameHub';
// Import các component tĩnh (tạm thời)
import ImageGallery from './components/ImageGallery';
import FinalMessage from './components/FinalMessage';

// --- Styled Components ---
const AppContainer = styled.div`
  min-height: 100vh;
  font-family: sans-serif;
  background-color: #f3f4f6; /* Màu nền nhẹ */
`;

const GallerySection = styled.section`
  /* CSS cho khu vực Gallery */
  padding: 4rem 1rem;
  background-color: white;
  min-height: 100vh; /* Gallery đủ dài để scroll */
`;

const Placeholder = styled.div`
  min-height: 50vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.5rem;
  color: #9ca3af;
  border-top: 2px dashed #d1d5db;
`;


// --- Dữ liệu tĩnh cho Game ---
const GAME_COUNT = 4;
const gamesData = [
  { id: 1, title: "Câu đố Kỷ niệm", solvedImage: "/assets/user_images/pic_1_unlocked.png" },
  { id: 2, title: "Xếp hình Tình yêu", solvedImage: "/assets/user_images/pic_2_unlocked.png" },
  { id: 3, title: "Thử thách Trí nhớ", solvedImage: "/assets/user_images/pic_3_unlocked.png" },
  { id: 4, title: "Đi tìm Kho báu ẩn", solvedImage: "/assets/user_images/pic_4_unlocked.png" },
];

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  // Trạng thái game (được lưu trong Local Storage)
  const [unlockedGames, setUnlockedGames] = useLocalStorage('unlocked_game_ids', []);

  const handleGameSolved = (gameId) => {
    if (!unlockedGames.includes(gameId)) {
      setUnlockedGames([...unlockedGames, gameId]);
    }
  };

  const allGamesSolved = useMemo(() => {
    return unlockedGames.length === GAME_COUNT;
  }, [unlockedGames]);

  return (
    <AppContainer>

      {/* 1. Màn hình Chào */}
      {showWelcome && <WelcomeScreen onStart={() => setShowWelcome(false)} />}

      {!showWelcome && (
        <>
          {/* 2. Khu vực Mini Game */}
          <section id="game-section">
            <MiniGameHub
              gamesData={gamesData}
              unlockedGames={unlockedGames}
              onGameSolved={handleGameSolved}
            />
          </section>

          {/* 3. Khu vực Gallery */}
          <GallerySection id="gallery-section">
            {allGamesSolved ? (
              // Khi đã mở khóa hết: Hiển thị Gallery thật (Cần tạo file ImageGallery.jsx)
              <ImageGallery />
            ) : (
              // Khi chưa mở khóa hết: Hiện thông báo và không cho scroll xuống sâu
              <Placeholder>
                <p>🔑 Hãy mở khóa tất cả {GAME_COUNT} ô game để xem những hình ảnh bất ngờ này! 💖</p>
              </Placeholder>
            )}
          </GallerySection>

          {/* 4. Lời chúc Cuối */}
          {allGamesSolved && <FinalMessage />}
        </>
      )}
    </AppContainer>
  );
}

export default App;