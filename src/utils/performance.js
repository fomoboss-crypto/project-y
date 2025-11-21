import React from 'react';

// Performance optimization utilities

// Debounce function for performance-sensitive operations
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function for scroll and resize events
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Image compression utility
export const compressImage = (file, maxWidth = 1920, quality = 0.8) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(resolve, 'image/jpeg', quality);
    };
    
    img.src = URL.createObjectURL(file);
  });
};

// Memory management for Three.js
export const disposeThreeObject = (object) => {
  if (!object) return;
  
  if (object.geometry) {
    object.geometry.dispose();
  }
  
  if (object.material) {
    if (Array.isArray(object.material)) {
      object.material.forEach(material => {
        if (material.map) material.map.dispose();
        if (material.normalMap) material.normalMap.dispose();
        if (material.roughnessMap) material.roughnessMap.dispose();
        material.dispose();
      });
    } else {
      if (object.material.map) object.material.map.dispose();
      if (object.material.normalMap) object.material.normalMap.dispose();
      if (object.material.roughnessMap) object.material.roughnessMap.dispose();
      object.material.dispose();
    }
  }
  
  if (object.children) {
    object.children.forEach(child => disposeThreeObject(child));
  }
};

// Viewport detection for mobile optimization
export const getViewportInfo = () => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;
  const isDesktop = width >= 1024;
  const pixelRatio = window.devicePixelRatio || 1;
  
  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    pixelRatio,
    aspectRatio: width / height
  };
};

// Performance monitoring
export class PerformanceMonitor {
  constructor() {
    this.metrics = {
      fps: 0,
      frameTime: 0,
      memoryUsage: 0
    };
    this.frameCount = 0;
    this.lastTime = performance.now();
    this.isMonitoring = false;
  }
  
  start() {
    this.isMonitoring = true;
    this.monitor();
  }
  
  stop() {
    this.isMonitoring = false;
  }
  
  monitor() {
    if (!this.isMonitoring) return;
    
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    
    this.frameCount++;
    this.metrics.frameTime = deltaTime;
    
    // Calculate FPS every second
    if (this.frameCount % 60 === 0) {
      this.metrics.fps = Math.round(1000 / deltaTime);
      
      // Memory usage (if available)
      if (performance.memory) {
        this.metrics.memoryUsage = Math.round(
          performance.memory.usedJSHeapSize / 1048576
        ); // Convert to MB
      }
    }
    
    this.lastTime = currentTime;
    requestAnimationFrame(() => this.monitor());
  }
  
  getMetrics() {
    return { ...this.metrics };
  }
}

// Lazy loading utility for components
export const createLazyComponent = (importFunc) => {
  return React.lazy(() => 
    importFunc().then(module => ({
      default: module.default || module
    }))
  );
};

export default {
  debounce,
  throttle,
  compressImage,
  disposeThreeObject,
  getViewportInfo,
  PerformanceMonitor,
  createLazyComponent
};