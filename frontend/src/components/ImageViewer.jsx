import { useState, useEffect } from 'react';
import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';

function ImageViewer({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0); // reset to first image on filter change
  }, [images]);

  if (images.length === 0) {
    return <div className="image-viewer">No categories selected.</div>;
  }

  const handleNext = () =>
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );

  const handlePrev = () =>
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );

  const { src, alt, title, credit, source } = images[currentIndex];

  return (
    <div className="image-viewer">
      <div className="image-controls">
        <button onClick={handlePrev}>
          <AiOutlineLeft size={25} /> Prev
        </button>
        <button onClick={handleNext}>
          Next <AiOutlineRight size={25} />
        </button>
      </div>

      <img
        src={src}
        alt={alt}
        title={title || `© ${credit}`}
        className="prompt-image"
      />

      {credit && source && (
        <p className="image-credit">
          Photo by{' '}
          <a href={source} target="_blank" rel="noopener noreferrer">
            {credit}
          </a>{' '}
          on Unsplash
        </p>
      )}
    </div>
  );
}

export default ImageViewer;
