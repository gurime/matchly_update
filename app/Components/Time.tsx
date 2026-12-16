'use client';

import { useEffect, useState } from 'react';

export default function Time() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      &copy; {year ?? '2026'} Matchly. All rights reserved.
    </>
  );
}