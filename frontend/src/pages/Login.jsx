import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const registered = location.state?.registered;
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5001/api/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || '로그인 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      {/* 왼쪽 브랜드 패널 */}
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand-logo">
          CUSTOM<span>LOOKS</span>
        </Link>
        <div className="auth-brand-copy">
          <h2>당신의 스타일을<br /><span className="highlight">디자인하세요</span></h2>
          <p>커스텀 룩스와 함께<br />나만의 패션을 완성하세요.</p>
        </div>
        <div className="auth-brand-accent" />
      </div>

      {/* 오른쪽 폼 패널 */}
      <div className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div className="auth-form-header">
            <p className="auth-form-eyebrow">WELCOME BACK</p>
            <h1 className="auth-form-title">로그인</h1>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="auth-field">
              <label htmlFor="email">이메일</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="이메일을 입력하세요"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password">비밀번호</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
            </div>

            {registered && (
              <p className="auth-success">회원가입이 완료되었습니다. 로그인해 주세요.</p>
            )}
            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>

          <div className="auth-footer-links">
            <span>아직 회원이 아니신가요?</span>
            <Link to="/register" className="auth-switch-link">회원가입</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
