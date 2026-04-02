import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('user') || 'null'));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav>
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          CUSTOM<span>LOOKS</span>
        </Link>

        {/* 데스크탑 메뉴 */}
        <ul className="nav-links">
          <li><a href="#shop">쇼핑</a></li>
          <li><a href="#custom">커스터마이저</a></li>
          <li><a href="#about">브랜드 소개</a></li>
        </ul>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="nav-username">{user.name}님 환영합니다.</span>
              <button className="btn-auth" onClick={handleLogout}>로그아웃</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-auth">로그인</Link>
              <Link to="/register" className="btn-auth btn-auth-primary">회원가입</Link>
            </>
          )}
          <a href="#cart" className="btn-cart" aria-label="장바구니">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="cart-count">0</span>
          </a>

          {/* 햄버거 버튼 (모바일 전용) */}
          <button
            className={`hamburger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="메뉴 열기"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* 모바일 드로어 */}
      {menuOpen && (
        <div className="mobile-overlay" onClick={closeMenu}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <button className="mobile-drawer-close" onClick={closeMenu} aria-label="닫기">✕</button>
            <ul className="mobile-nav-links">
              <li><a href="#shop" onClick={closeMenu}>쇼핑</a></li>
              <li><a href="#custom" onClick={closeMenu}>커스터마이저</a></li>
              <li><a href="#about" onClick={closeMenu}>브랜드 소개</a></li>
            </ul>
            <div className="mobile-nav-actions">
              {user ? (
                <>
                  <span className="mobile-nav-user">{user.name}님 환영합니다.</span>
                  <button className="mobile-nav-btn" onClick={handleLogout}>로그아웃</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-nav-btn" onClick={closeMenu}>로그인</Link>
                  <Link to="/register" className="mobile-nav-btn mobile-nav-btn--primary" onClick={closeMenu}>회원가입</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
