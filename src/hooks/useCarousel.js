import { useEffect, useState } from 'react';

export default function useCarousel(totalItems) {
  const [perPage, setPerPage] = useState(getPerPage());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setPerPage(getPerPage());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, totalItems - perPage);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  const next = () => setIndex((i) => Math.min(i + 1, maxIndex));
  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const goTo = (i) => setIndex(Math.min(Math.max(i, 0), maxIndex));

  return { index, perPage, maxIndex, next, prev, goTo };
}

function getPerPage() {
  if (typeof window === 'undefined') return 4;
  const w = window.innerWidth;
  if (w < 576) return 1;
  if (w < 768) return 2;
  if (w < 992) return 3;
  return 4;
}
