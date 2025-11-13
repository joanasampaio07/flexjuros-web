import React from 'react';
import './CommonScreen.css';

export default function ReportsScreen() {
  return (
    <div className="screen-container">
      <div className="screen-header">
        <h1 className="screen-title">Relatórios</h1>
        <button className="btn-primary">📊 Exportar</button>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Receita Mensal</h3>
          <div className="chart-placeholder">
            <div className="bar-chart">
              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'].map((month, i) => (
                <div key={month} className="bar-group">
                  <div className="bar" style={{height: `${(i + 1) * 30}px`}}></div>
                  <span>{month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Status das Cobranças</h3>
          <div className="chart-placeholder">
            <div className="pie-chart">
              <div className="pie-segment green" style={{width: '40%'}}>Pagas 40%</div>
              <div className="pie-segment yellow" style={{width: '35%'}}>Pendentes 35%</div>
              <div className="pie-segment red" style={{width: '25%'}}>Vencidas 25%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Métricas do Período</h2>
        <div className="metrics-grid">
          <div className="metric-item">
            <span className="metric-label">Taxa de Conversão</span>
            <span className="metric-value">85%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Ticket Médio</span>
            <span className="metric-value">R$ 1.542,00</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Inadimplência</span>
            <span className="metric-value">15%</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Tempo Médio de Recebimento</span>
            <span className="metric-value">12 dias</span>
          </div>
        </div>
      </div>
    </div>
  );
}
