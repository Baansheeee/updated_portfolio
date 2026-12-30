'use client';

import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    window.location.replace('/');
  }, []);
  return (
    <div className="container">
      <div className="page-head">
        <h1>Redirecting home…</h1>
      </div>
    </div>
  );
}
