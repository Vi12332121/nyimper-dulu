'use client';

import React from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <html>
      <body>
        <div style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          height: '100vh',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8f9fa'
        }}>
          {isDevelopment ? (
            <div style={{
              textAlign: 'left',
              padding: '2rem',
              borderRadius: '8px',
              backgroundColor: 'white',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              maxWidth: '800px',
              width: '90%',
              overflow: 'auto',
              border: '1px solid #dee2e6'
            }}>
              <h2 style={{ fontSize: '1.75rem', color: '#dc3545', margin: '0 0 1rem 0', borderBottom: '1px solid #dee2e6', paddingBottom: '1rem' }}>
                Application Error
              </h2>
              <h3 style={{ fontSize: '1.1rem', color: '#495057', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Error Message:</h3>
              <pre style={{
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word',
                background: '#e9ecef',
                padding: '1rem',
                borderRadius: '4px',
                color: '#212529',
                fontSize: '0.9rem',
                fontFamily: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace'
              }}>
                {error.message}
              </pre>
              {error.stack && (
                <>
                  <h3 style={{ fontSize: '1.1rem', color: '#495057', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Stack Trace:</h3>
                  <pre style={{
                    whiteSpace: 'pre-wrap',
                    wordWrap: 'break-word',
                    background: '#e9ecef',
                    padding: '1rem',
                    borderRadius: '4px',
                    color: '#212529',
                    fontSize: '0.9rem',
                    maxHeight: '250px',
                    overflowY: 'auto'
                  }}>
                    {error.stack}
                  </pre>
                </>
              )}
            </div>
          ) : (
            <div>
              <h1 style={{ display: 'inline-block', borderRight: '1px solid rgba(0, 0, 0,.3)', margin: '0 20px 0 0', padding: '10px 23px 10px 0', fontSize: '24px', fontWeight: 500, verticalAlign: 'top' }}>
                500
              </h1>
              <div style={{ display: 'inline-block', textAlign: 'left', lineHeight: '49px', height: '49px', verticalAlign: 'middle' }}>
                <h2 style={{ fontSize: '14px', fontWeight: 'normal', lineHeight: 'inherit', margin: 0, padding: 0 }}>
                  There was an error on the server.
                </h2>
              </div>
            </div>
          )}
          <button
            onClick={() => reset()}
            style={{
              marginTop: '2rem',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              backgroundColor: '#007bff',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
