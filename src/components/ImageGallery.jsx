// src/components/ImageGallery.jsx
import React from 'react';
import styled from 'styled-components';

const GalleryWrapper = styled.div`
    padding: 2rem;
    text-align: center;
`;

const ImageGallery = () => {
  return (
    <GalleryWrapper>
      <h2>Khu vực Gallery Ảnh (Giai đoạn 4)</h2>
      <p>Nội dung này sẽ là các hình ảnh đẹp của bạn và người yêu.</p>
      {/* Bạn sẽ thay thế bằng code hiển thị ảnh */}
      <div style={{ height: '1000px', backgroundColor: '#f0f0f0', border: '1px solid #ccc', margin: '20px auto' }}>
        [Nội dung Gallery kéo dài để tạo Scroll]
      </div>
    </GalleryWrapper>
  );
};

export default ImageGallery;