import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import './CommonScreen.css';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Deseja realmente sair?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="screen-container">
      <div className="screen-header">
        <h1 className="screen-title">Perfil</h1>
      </div>

      <div className="profile-layout">
        <div className="profile-card">
          <div className="profile-avatar-large">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2 className="profile-name">{user?.name || 'Usuário'}</h2>
          <p className="profile-email">{user?.email || 'email@exemplo.com'}</p>
          <button className="btn-outline">Editar Perfil</button>
        </div>

        <div className="section">
          <h2 className="section-title">Configurações</h2>
          <div className="menu-list">
            <button className="menu-item">
              <span>👤</span>
              <span>Informações Pessoais</span>
            </button>
            <button className="menu-item">
              <span>🔔</span>
              <span>Notificações</span>
            </button>
            <button className="menu-item">
              <span>🔐</span>
              <span>Segurança e Privacidade</span>
            </button>
            <button className="menu-item">
              <span>💳</span>
              <span>Métodos de Pagamento</span>
            </button>
            <button className="menu-item">
              <span>❓</span>
              <span>Ajuda e Suporte</span>
            </button>
            <button className="menu-item">
              <span>ℹ️</span>
              <span>Sobre</span>
            </button>
          </div>
        </div>

        <div className="section">
          <button className="btn-danger-full" onClick={handleLogout}>
            🚪 Sair da Conta
          </button>
          <p className="version-text">Versão 1.0.0</p>
        </div>
      </div>
    </div>
  );
}
