import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import './LoginScreen.css';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    
    // Simulando login
    setTimeout(() => {
      login({
        id: '1',
        email: email,
        name: 'Usuário Demo',
        role: 'admin'
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-logo">
          <div className="logo-icon">💰</div>
          <h1 className="app-name">Flex Juros</h1>
          <p className="tagline">Gestão completa de cobranças</p>
        </div>

        <div className="login-card">
          <h2 className="login-title">Bem-vindo!</h2>
          <p className="login-subtitle">Faça login na sua conta</p>

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                autoComplete="email"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                autoComplete="current-password"
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>

            <button type="button" className="btn-link">
              Esqueceu sua senha?
            </button>
          </form>
        </div>

        <div className="login-footer">
          <p className="register-text">
            Não tem uma conta? <button className="register-link">Cadastre-se</button>
          </p>
        </div>

        <div className="footer-text">
          © 2025 Flex Juros. Todos os direitos reservados.
        </div>
      </div>
    </div>
  );
}
