import React, { useState, useEffect } from 'react';

export function ScarcityTimer() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 41, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(current => {
        if (current.seconds > 0) {
          return { ...current, seconds: current.seconds - 1 };
        } else if (current.minutes > 0) {
          return { minutes: current.minutes - 1, seconds: 59 };
        }
        return current;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      style={{
        width: '100%',
        fontSize: '14px',
        padding: '10px 2.5%',
        margin: '10px 0',
        textShadow: '0 1px 0 rgba(255, 255, 255, 0.5)',
        textAlign: 'center',
        borderRadius: '10px',
        color: 'red',
        outline: '2px solid red',
        backgroundColor: 'rgb(255, 217, 217)',
        fontFamily: '"Poppins", sans-serif',
        boxSizing: 'border-box',
        textDecoration: 'none'
      }}
    >
      <b>A promoção vai acabar em:</b>
      <div 
        className="countdown"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          marginTop: '10px'
        }}
      >
        <div 
          className="box"
          style={{
            background: '#ff0000',
            padding: '10px 20px',
            borderRadius: '8px',
            color: 'white',
            minWidth: '80px',
            textAlign: 'center'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: 'bold', display: 'block' }}>
            {String(timeLeft.minutes).padStart(2, '0')}
          </span>
          <p style={{ fontSize: '14px', marginTop: '5px' }}>Minutos</p>
        </div>
        
        <div 
          className="box"
          style={{
            background: '#ff0000',
            padding: '10px 20px',
            borderRadius: '8px',
            color: 'white',
            minWidth: '80px',
            textAlign: 'center'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: 'bold', display: 'block' }}>
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
          <p style={{ fontSize: '14px', marginTop: '5px' }}>Segundos</p>
        </div>
      </div>
    </div>
  );
}