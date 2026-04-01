import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo" style={{fontSize: '2rem'}}>CUSTOM<span>LOOKS</span></div>
          <p style={{maxWidth: '300px', color: 'var(--text-muted)', marginTop: '1.5rem'}}>
            2024년부터 이어온 완성도 높은 커스텀 어페럴. 당신의 스타일, 당신의 규칙입니다.
          </p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>쇼핑</h4>
            <ul>
              <li><a href="#all">모든 티셔츠</a></li>
              <li><a href="#new">신상품</a></li>
              <li><a href="#sale">세일</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>고객지원</h4>
            <ul>
              <li><a href="#faq">자주 묻는 질문</a></li>
              <li><a href="#shipping">배송 안내</a></li>
              <li><a href="#contact">문의하기</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>정책</h4>
            <ul>
              <li><a href="#terms">이용약관</a></li>
              <li><a href="#privacy">개인정보처리방침</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 CUSTOM LOOKS. All rights reserved.</p>
        <div className="socials">
          <a href="#ig" style={{marginRight: '1rem', textDecoration: 'none', color: 'var(--text-muted)'}}>Instagram</a>
          <a href="#tw" style={{textDecoration: 'none', color: 'var(--text-muted)'}}>TikTok</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
