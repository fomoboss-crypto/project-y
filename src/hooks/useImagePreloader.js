import { useState, useEffect } from 'react';

export const useImagePreloader = (imageUrls) => {
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!imageUrls || imageUrls.length === 0) {
      setIsLoading(false);
      return;
    }

    let loadedCount = 0;
    const totalImages = imageUrls.length;
    
    const preloadImage = (url) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loadedCount++;
          setLoadedImages(prev => new Set([...prev, url]));
          setProgress((loadedCount / totalImages) * 100);
          resolve(url);
        };
        img.onerror = () => {
          loadedCount++;
          setProgress((loadedCount / totalImages) * 100);
          reject(url);
        };
        img.src = url;
      });
    };

    const preloadAllImages = async () => {
      try {
        await Promise.allSettled(imageUrls.map(preloadImage));
      } finally {
        setIsLoading(false);
      }
    };

    preloadAllImages();
  }, [imageUrls]);

  return { loadedImages, isLoading, progress };
};

export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
};

export default useImagePreloader;