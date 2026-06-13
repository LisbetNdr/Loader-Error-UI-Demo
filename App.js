import React, { useState } from 'react';
import Loader from './Loader';
import ErrorView from './ErrorView';

const fetchMockData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({
          name: "Lisbet",
          role: "Full Stack Developer Student",
          location: "Indonesia",
          bio: "Passionate about learning MERN Stack and software debugging techniques."
        });
      } else {
        reject("Failed to fetch user data. Server is busy.");
      }
    }, 2000); 
  });
};

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const handleFetch = () => {
    setIsLoading(true); 
    setError(null);   
    setData(null);      

    fetchMockData()
      .then((response) => {
        setData(response);   
        setIsLoading(false); 
      })
      .catch((err) => {
        setError(err);       
        setIsLoading(false); 
      });
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', textAlign: 'center' }}>
      <h2>Asynchronous State Laboratory</h2>
      <p>Klik tombol di bawah untuk menyimulasikan pengambilan data profil mahasiswa.</p>
      
      <button 
        onClick={handleFetch}
        disabled={isLoading}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '50px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          marginBottom: '30px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}
      >
        {isLoading ? 'Fetching Data...' : 'Load User Profile'}
      </button>

      <hr style={{ maxWidth: '500px', margin: '0 auto 30px auto', border: '0.5px solid #eee' }} />
      
      {/* Kondisi 1: Saat Loading Aktif */}
      {isLoading && <Loader />}

      {error && <ErrorView message={error} onRetry={handleFetch} />}

      {data && (
        <div style={{
          border: '1px solid #e0e0e0',
          borderRadius: '12px',
          padding: '25px',
          maxWidth: '350px',
          margin: '0 auto',
          backgroundColor: '#fff',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
          textAlign: 'left'
        }}>
          <h3 style={{ margin: '0 0 5px 0', color: '#333' }}>{data.name}</h3>
          <p style={{ margin: '0 0 15px 0', color: '#007bff', fontWeight: 'bold', fontSize: '14px' }}>{data.role}</p>
          <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>{data.bio}</p>
          <div style={{ marginTop: '15px', fontSize: '12px', color: '#999' }}>📍 {data.location}</div>
        </div>
      )}
    </div>
  );
}

export default App;
