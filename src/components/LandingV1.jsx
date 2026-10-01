import React, { useEffect } from 'react';

const LandingV1 = () => {
  useEffect(() => {
    document.title = "LBB · Your White-Label Video Production Backend";
  }, []);

  return (
    <iframe
      src="/landing-v1/index.html"
      title="LBB Landing V1"
      className="fixed inset-0 w-full h-full border-none z-[9999]"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        border: 'none',
        margin: 0,
        padding: 0,
        backgroundColor: '#F3F2F2'
      }}
    />
  );
};

export default LandingV1;
