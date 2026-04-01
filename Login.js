import React from 'react';

const loginStyles = `
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #FFF5F7 0%, #FCE4EC 100%);
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .login-background {
    position: absolute;
    top: -50%;
    right: -10%;
    width: 500px;
    height: 500px;
    background: rgba(231, 84, 128, 0.1);
    border-radius: 50%;
    pointer-events: none;
  }

  .login-box {
    background: white;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 10px 40px rgba(231, 84, 128, 0.15);
    width: 100%;
    max-width: 420px;
    z-index: 10;
    animation: slideUp 0.5s ease-out;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .login-header {
    text-align: center;
    margin-bottom: 40px;
  }

  .login-logo {
    font-size: 44px;
    font-weight: bold;
    color: #333333;
    margin: 0;
    font-family: 'Playfair Display', Georgia, serif;
  }

  .login-subtitle {
    font-size: 18px;
    color: #E75480;
    margin: 8px 0 0 0;
  }

  .login-title {
    font-size: 24px;
    font-weight: bold;
    color: #333333;
    text-align: center;
    margin-bottom: 24px;
  }

  .login-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
  }

  .form-group label {
    font-size: 14px;
    font-weight: 600;
    color: #333333;
    margin-bottom: 8px;
  }

  .form-group input {
    padding: 12px 14px;
    border: 1px solid #F8C8DC;
    border-radius: 8px;
    font-size: 14px;
    color: #333333;
    background-color: #FAFAFA;
    transition: all 0.3s ease;
  }

  .form-group input:focus {
    outline: none;
    border-color: #E75480;
    background-color: white;
    box-shadow: 0 0 0 3px rgba(231, 84, 128, 0.1);
  }

  .form-group input:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .form-group input::placeholder {
    color: #CCCCCC;
  }

  .error-message {
    background: #FFEBEE;
    border-left: 3px solid #E75480;
    padding: 12px;
    border-radius: 4px;
    font-size: 13px;
    color: #C62828;
    margin-bottom: 16px;
    animation: shake 0.3s ease-in-out;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  .login-button {
    background: linear-gradient(135deg, #E75480, #D63469);
    color: white;
    border: none;
    padding: 14px 20px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
  }

  .login-button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(231, 84, 128, 0.3);
  }

  .login-button:active:not(:disabled) {
    transform: translateY(0);
  }

  .login-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .demo-info {
    margin-top: 28px;
    padding: 16px;
    background: #FFF0F5;
    border-radius: 8px;
    border-left: 3px solid #E75480;
  }

  .demo-title {
    font-size: 12px;
    font-weight: 600;
    color: #333333;
    margin: 0 0 8px 0;
  }

  .demo-text {
    font-size: 12px;
    color: #666666;
    margin: 4px 0;
  }

  .demo-text strong {
    color: #E75480;
    font-weight: 600;
  }

  .demo-note {
    font-size: 11px;
    color: #999999;
    margin-top: 8px;
    font-style: italic;
  }

  .login-footer {
    text-align: center;
    margin-top: 28px;
    padding-top: 20px;
    border-top: 1px solid #F0F0F0;
  }

  .login-footer p {
    font-size: 12px;
    color: #999999;
    margin: 0;
  }

  @media (max-width: 480px) {
    .login-box {
      padding: 24px;
      max-width: 100%;
      margin: 16px;
    }

    .login-logo {
      font-size: 36px;
    }

    .login-background {
      width: 300px;
      height: 300px;
      top: -20%;
      right: -5%;
    }
  }
`;

function Login({ onLogin }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    
    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      const userData = {
        email: email,
        name: email.split('@')[0],
        loginTime: new Date().toISOString(),
      };

      localStorage.setItem('nykaaUser', JSON.stringify(userData));

      setLoading(false);
      onLogin(userData);
    }, 1500);
  };

  return (
    <>
      <style>{loginStyles}</style>
      <div className="login-container">
        <div className="login-box">
          <div className="login-header">
            <h1 className="login-logo">💄 Nykaa BI</h1>
            <p className="login-subtitle">Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <h2 className="login-title">Login to Dashboard</h2>

            {error && (
              <div className="error-message">
                ❌ {error}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="your@email.com"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter your password"
                disabled={loading}
              />
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span> Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div className="demo-info">
            <p className="demo-title">📝 Demo Account:</p>
            <p className="demo-text">Email: <strong>demo@nykaa.com</strong></p>
            <p className="demo-text">Password: <strong>anything</strong></p>
            <p className="demo-note">(Any email/password works)</p>
          </div>

          <div className="login-footer">
            <p>© 2026 Nykaa Analytics. All rights reserved.</p>
          </div>
        </div>

        <div className="login-background"></div>
      </div>
    </>
  );
}

export default Login;