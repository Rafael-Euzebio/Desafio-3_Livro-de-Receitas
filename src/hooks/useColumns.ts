import { useEffect, useState } from 'react';

function getColumns(width: number) {
  if (width >= 1024) return 4; // lg
  if (width >= 768) return 3;  // md
  if (width >= 640) return 2;  // sm
  return 1;
}

export function useColumns() {
  const [columns, setColumns] = useState(() =>
    getColumns(typeof window !== 'undefined' ? window.innerWidth : 1024)
  );

  useEffect(() => {
    function handleResize() {
      setColumns(getColumns(window.innerWidth));
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return columns;
}