import { useState, useEffect } from 'react';

function AdminPanel({ token, user, onLogout }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    try {
      const tokenPayload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(tokenPayload));
      const expirationTime = decodedPayload.exp * 1000; 

      const updateTimer = () => {
        const now = Date.now();
        const difference = expirationTime - now;

        if (difference <= 0) {
          clearInterval(timerInterval);
          alert('Session expired! Logging out.');
          onLogout();
          return;
        }

        const minutes = Math.floor(difference / 1000 / 60);
        const seconds = Math.floor((difference / 1000) % 60);
        const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        setTimeLeft(formattedTime);
      };

      updateTimer();
      const timerInterval = setInterval(updateTimer, 1000);

      return () => clearInterval(timerInterval);
    } catch (err) {
      console.error('Error parsing token:', err);
      setTimeLeft('Error');
    }
  }, [token, onLogout]);

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <header className="navbar navbar-dark bg-dark px-3 shadow-sm d-flex justify-content-between align-items-center">
        <h2 className="navbar-brand mb-0 fs-3">Admin Panel</h2>
        
        <div className="d-flex align-items-center gap-3 text-white">
          <span>Logged in as: <strong className="text-info">{user?.username}</strong></span>
          
          <span className="badge bg-secondary p-2 fs-6 border border-light border-opacity-25">
            Session ends in: <strong className="text-danger">{timeLeft}</strong>
          </span>

          <button onClick={onLogout} className="btn btn-danger btn-sm fw-bold">
            Logout
          </button>
        </div>
      </header>

      <main className="flex-grow-1 p-4">
        <h3 className="mb-2">Dashboard Overview</h3>
        <p className="text-muted">Your interactive tables will load here.</p>
        
        <div className="border border-2 border-secondary border-dashed rounded p-5 text-center text-secondary bg-white shadow-sm mt-4">
          [Interactive Tables Content Container]
        </div>
      </main>
    </div>
  );
}

export default AdminPanel;