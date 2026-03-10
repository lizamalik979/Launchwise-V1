"use client"

import { useState, useEffect } from 'react';

interface DelayedLoadProps {
  children: React.ReactNode;
  delay?: number;
}

const DelayedLoad = ({ children, delay = 300 }: DelayedLoadProps) => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  if (!shouldRender) {
    return <div className="h-96 bg-gray-100 animate-pulse" />;
  }

  return <>{children}</>;
};

export default DelayedLoad; 