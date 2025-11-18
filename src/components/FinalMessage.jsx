// src/components/FinalMessage.jsx
import React from 'react';
import styled from 'styled-components';

const FinalWrapper = styled.div`
    padding: 5rem 2rem;
    background-color: #ffe4e6; /* Màu hồng nhạt */
    text-align: center;
`;

const FinalMessage = () => {
  return (
    <FinalWrapper>
      <h1>🎉 Chúc Mừng Sinh Nhật Người Yêu Yêu Quý! 🎂</h1>
      <p style={{ fontSize: '1.25rem', marginTop: '1rem' }}>Đây là lời chúc ý nghĩa nhất ở cuối hành trình.</p>
      {/* Bạn sẽ điền lời chúc chân thành của mình vào đây */}
    </FinalWrapper>
  );
};

export default FinalMessage;