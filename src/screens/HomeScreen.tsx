import React from 'react';
import './HomeScreen.css';

export default function HomeScreen() {
  return (
    <div className="screen-container">
      <div className="screen-header">
        <h1 className="screen-title">Dashboard</h1>
        <p className="screen-subtitle">Bem-vindo ao Flex Juros</p>
      </div>

      <div className="cards-grid">
        <div className="stat-card green">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <p className="stat-label">Total a Receber</p>
            <h2 className="stat-value">R$ 45.280,00</h2>
            <p className="stat-change positive">↑ 12% vs mês passado</p>
          </div>
        </div>

        <div className="stat-card red">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <p className="stat-label">Vencidas</p>
            <h2 className="stat-value">8</h2>
            <p className="stat-change negative">R$ 8.450,00</p>
          </div>
        </div>

        <div className="stat-card blue">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <p className="stat-label">Total de Clientes</p>
            <h2 className="stat-value">127</h2>
            <p className="stat-change positive">↑ 5 novos este mês</p>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <p className="stat-label">Pagas este Mês</p>
            <h2 className="stat-value">34</h2>
            <p className="stat-change">R$ 28.900,00</p>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Cobranças Recentes</h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Valor</th>
                <th>Vencimento</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>João Silva</td>
                <td>R$ 1.200,00</td>
                <td>15/11/2025</td>
                <td><span className="badge badge-pending">Pendente</span></td>
              </tr>
              <tr>
                <td>Maria Santos</td>
                <td>R$ 850,00</td>
                <td>10/11/2025</td>
                <td><span className="badge badge-overdue">Vencida</span></td>
              </tr>
              <tr>
                <td>Pedro Costa</td>
                <td>R$ 2.500,00</td>
                <td>08/11/2025</td>
                <td><span className="badge badge-paid">Paga</span></td>
              </tr>
              <tr>
                <td>Ana Oliveira</td>
                <td>R$ 680,00</td>
                <td>20/11/2025</td>
                <td><span className="badge badge-pending">Pendente</span></td>
              </tr>
              <tr>
                <td>Carlos Mendes</td>
                <td>R$ 1.450,00</td>
                <td>05/11/2025</td>
                <td><span className="badge badge-overdue">Vencida</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Atividades Recentes</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon green">✓</div>
            <div className="activity-content">
              <p className="activity-title">Pagamento recebido</p>
              <p className="activity-subtitle">João Silva - R$ 1.200,00</p>
            </div>
            <span className="activity-time">2h atrás</span>
          </div>
          <div className="activity-item">
            <div className="activity-icon blue">👤</div>
            <div className="activity-content">
              <p className="activity-title">Novo cliente cadastrado</p>
              <p className="activity-subtitle">Empresa ABC Ltda</p>
            </div>
            <span className="activity-time">5h atrás</span>
          </div>
          <div className="activity-item">
            <div className="activity-icon orange">📄</div>
            <div className="activity-content">
              <p className="activity-title">Nova cobrança criada</p>
              <p className="activity-subtitle">Maria Santos - R$ 850,00</p>
            </div>
            <span className="activity-time">1d atrás</span>
          </div>
        </div>
      </div>
    </div>
  );
}
