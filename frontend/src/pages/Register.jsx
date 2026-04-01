import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  agreements: {
    termsOfService: false,
    privacyPolicy: false,
    marketing: false,
  },
};

function EyeIcon({ open }) {
  return open ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPw, setShowPw] = useState(false);
  const [showPwConfirm, setShowPwConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError('');
    if (name.startsWith('agreements.')) {
      const key = name.split('.')[1];
      setForm((prev) => ({
        ...prev,
        agreements: { ...prev.agreements, [key]: type === 'checkbox' ? checked : value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAllAgree = (e) => {
    const checked = e.target.checked;
    setForm((prev) => ({
      ...prev,
      agreements: { termsOfService: checked, privacyPolicy: checked, marketing: checked },
    }));
  };

  const allAgreed = Object.values(form.agreements).every(Boolean);

  const validate = () => {
    if (!form.name.trim())                           return '이름을 입력해 주세요.';
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email))
                                                     return '올바른 이메일 형식을 입력해 주세요.';
    if (!form.password || form.password.length < 8)  return '비밀번호는 최소 8자 이상이어야 합니다.';
    if (form.password !== form.passwordConfirm)      return '비밀번호가 일치하지 않습니다.';
    if (!form.agreements.termsOfService || !form.agreements.privacyPolicy)
                                                     return '필수 약관에 동의해 주세요.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    try {
      const { passwordConfirm, ...payload } = form;
      await axios.post('http://localhost:5001/api/auth/register', payload);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setError(err.response?.data?.message || '회원가입 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout auth-layout--register">
      {/* 왼쪽 브랜드 패널 */}
      <div className="auth-brand-panel">
        <Link to="/" className="auth-brand-logo">
          CUSTOM<span>LOOKS</span>
        </Link>
        <div className="auth-brand-copy">
          <h2>새로운 스타일의<br /><span className="highlight">시작.</span></h2>
          <p>지금 가입하고<br />나만의 커스텀 룩을 만들어 보세요.</p>
        </div>
        <div className="auth-brand-accent" />
      </div>

      {/* 오른쪽 폼 패널 */}
      <div className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div className="auth-form-header">
            <p className="auth-form-eyebrow">JOIN CUSTOMLOOKS</p>
            <h1 className="auth-form-title">회원가입</h1>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {/* 이름 */}
            <div className="auth-field">
              <label htmlFor="name">이름</label>
              <input
                id="name" name="name" type="text"
                placeholder="이름을 입력하세요"
                value={form.name} onChange={handleChange}
                autoComplete="name"
              />
            </div>

            {/* 이메일 */}
            <div className="auth-field">
              <label htmlFor="email">이메일</label>
              <input
                id="email" name="email" type="email"
                placeholder="이메일을 입력하세요"
                value={form.email} onChange={handleChange}
                autoComplete="email"
              />
            </div>

            {/* 비밀번호 */}
            <div className="auth-field">
              <label htmlFor="password">비밀번호</label>
              <div className="auth-input-wrap">
                <input
                  id="password" name="password"
                  type={showPw ? 'text' : 'password'}
                  placeholder="8자 이상 입력하세요"
                  value={form.password} onChange={handleChange}
                  autoComplete="new-password"
                />
                <button type="button" className="auth-eye-btn"
                  onClick={() => setShowPw((v) => !v)} aria-label="비밀번호 표시 전환">
                  <EyeIcon open={showPw} />
                </button>
              </div>
            </div>

            {/* 비밀번호 확인 */}
            <div className="auth-field">
              <label htmlFor="passwordConfirm">비밀번호 확인</label>
              <div className="auth-input-wrap">
                <input
                  id="passwordConfirm" name="passwordConfirm"
                  type={showPwConfirm ? 'text' : 'password'}
                  placeholder="비밀번호를 다시 입력하세요"
                  value={form.passwordConfirm} onChange={handleChange}
                  autoComplete="new-password"
                />
                <button type="button" className="auth-eye-btn"
                  onClick={() => setShowPwConfirm((v) => !v)} aria-label="비밀번호 확인 표시 전환">
                  <EyeIcon open={showPwConfirm} />
                </button>
              </div>
            </div>

            {/* 약관 동의 */}
            <div className="auth-agreements">
              <label className="agreement-row agreement-all">
                <input type="checkbox" checked={allAgreed} onChange={handleAllAgree} />
                <span>전체 동의</span>
              </label>
              <div className="agreement-divider" />

              <div className="agreement-row">
                <label className="agreement-row-inner">
                  <input type="checkbox" name="agreements.termsOfService"
                    checked={form.agreements.termsOfService} onChange={handleChange} />
                  <span>이용약관 동의 (필수)</span>
                </label>
                <a href="/terms" target="_blank" rel="noreferrer" className="agreement-view">보기</a>
              </div>

              <div className="agreement-row">
                <label className="agreement-row-inner">
                  <input type="checkbox" name="agreements.privacyPolicy"
                    checked={form.agreements.privacyPolicy} onChange={handleChange} />
                  <span>개인정보처리방침 동의 (필수)</span>
                </label>
                <a href="/privacy" target="_blank" rel="noreferrer" className="agreement-view">보기</a>
              </div>

              <label className="agreement-row">
                <label className="agreement-row-inner">
                  <input type="checkbox" name="agreements.marketing"
                    checked={form.agreements.marketing} onChange={handleChange} />
                  <span>마케팅 정보 수신 동의 (선택)</span>
                </label>
              </label>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? '처리 중...' : '회원가입'}
            </button>
          </form>

          <div className="auth-footer-links">
            <span>이미 회원이신가요?</span>
            <Link to="/login" className="auth-switch-link">로그인</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
