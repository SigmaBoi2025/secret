// src/components/WelcomeScreen.jsx (CẬP NHẬT)
import styled from 'styled-components';
import { motion } from 'framer-motion';

// --- Styled Components ---

const ScreenWrapper = styled.div`
  height: 100vh;
  /* Thay đổi: Sử dụng flexbox để căn giữa nội dung chính */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  /* Cho phép đặt Capibara ở vị trí tuyệt đối */
  position: relative; 
  
  color: white;
  background-image: url('/src/assets/background.png'); 
  background-size: cover;
  background-position: center;
  overflow: hidden; /* Đảm bảo Capibara không tràn ra ngoài */
`;

// CapibaraImage: Kích thước to hơn và đặt ở góc dưới trái
const CapibaraImage = styled(motion.img)`
  /* Kích thước mới: Khoảng 1/8 màn hình (tùy thuộc vào kích thước màn hình người dùng, dùng vw/vh) */
  width: 80%; /* Khoảng 1/4 chiều cao màn hình để đảm bảo nó to */
  height: auto; 
  
  /* Vị trí tuyệt đối */
  position: absolute;
  bottom: -42%; 
  left: -25%; /* Cách lề trái 5% */
  
  z-index: 10; /* Đảm bảo Capibara nằm trên các thành phần khác */
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: 800;
  margin-top: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  z-index: 5; /* Đặt nội dung chính trên Capibara nếu chúng chồng lên nhau */
`;

const SubText = styled.p`
  font-size: 1.25rem;
  margin-top: 1rem;
  max-width: 32rem;
  text-align: center;
  padding: 0.5rem;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  z-index: 5;
`;

const StartButton = styled(motion.button)`
  margin-top: 2rem;
  padding: 0.75rem 2rem;
  background-color: #ec4899;
  color: white;
  border-radius: 9999px;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  z-index: 5;
  
  &:hover {
    background-color: #db2777;
  }
`;

// --- Component Chính ---

const WelcomeScreen = ({ onStart }) => {
  return (
    <ScreenWrapper>
      {/* Capibara: Sử dụng Component mới */}
      <CapibaraImage
        src="/src/assets/capibara.png"
        alt="Capibara dẫn chuyện"
        animate={{ y: [0, -10, 0] }} // Hiệu ứng nhún nhảy (giữ nguyên)
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity
        }}
      />

      {/* Nội dung chính vẫn căn giữa */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Title>
          Chào Mừng Em Yêu!
        </Title>
        <SubText>
          Anh Capibara đã chuẩn bị một bất ngờ sinh nhật. Hãy bắt đầu hành trình mở khóa ký ức nhé!
        </SubText>
      </motion.div>

      <StartButton
        onClick={onStart}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Bắt Đầu
      </StartButton>
    </ScreenWrapper>
  );
};

export default WelcomeScreen;