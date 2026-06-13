import React from 'react';
function ErrorView({ message, onRetry }) {
  return (
    <div style={{
      backgroundColor: '#f8d7da',
      color: '#721c24',
      padding: '20px',
      borderRadius: '8px',
      border: '1px solid #f5c6cb',
      maxWidth: '400px',
      margin: '20px auto',
      textAlign: 'center'
    }}>
      <h3 style={{ margin: '0 0 10px 0' }}>⚠️ Connection Error</h3>
      <p style={{ fontSize: '14px', marginBottom: '15px' }}>{message}</p>
      
      <button 
        onClick={onRetry}
        style={{
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorView;