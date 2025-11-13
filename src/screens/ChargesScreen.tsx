import React from 'react';
import './CommonScreen.css';

export default function ChargesScreen() {
  return (
    <div className="screen-container">
      <div className="screen-header">
        <h1 className="screen-title">Cobranças</h1>
        <button className="btn-primary">+ Nova Cobrança</button>
      </div>

      <div className="section">
        <div className="filters">
          <input type="search" placeholder="Buscar cobrança..." className="search-input" />
          <select className="filter-select">
            <option>Todos os status</option>
            <option>Pendente</option>
            <option>Vencida</option>
            <option>Paga</option>
          </select>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Valor</th>
              <th>Vencimento</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr key={i}>
                <td>Cliente {i + 1}</td>
                <td>R$ {(Math.random() * 5000).toFixed(2)}</td>
                <td>{new Date().toLocaleDateString('pt-BR')}</td>
                <td>
                  <span className={`badge badge-${i % 3 === 0 ? 'paid' : i % 3 === 1 ? 'pending' : 'overdue'}`}>
                    {i % 3 === 0 ? 'Paga' : i % 3 === 1 ? 'Pendente' : 'Vencida'}
                  </span>
                </td>
                <td>
                  <button className="btn-action">Ver</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
