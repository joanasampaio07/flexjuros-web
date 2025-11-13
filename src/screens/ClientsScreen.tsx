import React from 'react';
import './CommonScreen.css';

export default function ClientsScreen() {
  return (
    <div className="screen-container">
      <div className="screen-header">
        <h1 className="screen-title">Clientes</h1>
        <button className="btn-primary">+ Novo Cliente</button>
      </div>

      <div className="section">
        <input type="search" placeholder="Buscar cliente..." className="search-input" />

        <div className="clients-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="client-card">
              <div className="client-avatar">{String.fromCharCode(65 + i)}</div>
              <div className="client-info">
                <h3 className="client-name">Cliente {i + 1}</h3>
                <p className="client-email">cliente{i + 1}@email.com</p>
                <p className="client-phone">(11) 98765-4321</p>
                <div className="client-stats">
                  <span className="stat">💰 R$ {(Math.random() * 10000).toFixed(2)}</span>
                  <span className="stat">📄 {Math.floor(Math.random() * 20)} cobranças</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
