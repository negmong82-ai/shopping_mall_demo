import React from 'react';

const products = [
  {
    id: 1,
    name: "미니멀 시그니처 화이트",
    price: "₩35,000",
    img: "/images/product_white_custom_png_1775024424427.png",
    tag: "베스트"
  },
  {
    id: 2,
    name: "바이브런트 옐로우 라인 아트",
    price: "₩38,000",
    img: "/images/product_yellow_custom_png_1775024445748.png",
    tag: "신상품"
  },
  {
    id: 3,
    name: "스트릿웨어 볼드 블랙",
    price: "₩42,000",
    img: "/images/product_black_custom_png_1775024465579.png",
    tag: "한정수량"
  }
];

function Body() {
  return (
    <main>
      <section className="hero">
        <img
          src="/images/hero_banner_custom_looks_png_1775024402715.png"
          alt="커스텀 룩스 패션"
          className="hero-img"
        />
        <div className="hero-content">
          <h1>당신의 스타일을<br/><span className="highlight">디자인하세요</span></h1>
          <p>고품질 베이직 티셔츠와 당신의 상상력이 만나는 곳. 커스텀 룩스의 직관적인 POD 시스템으로 나만의 패션을 완성하세요.</p>
          <a href="#custom" className="btn-primary">커스텀 시작하기</a>
        </div>
      </section>

      <section id="shop" className="section">
        <div className="section-header">
          <h2>신규 컬렉션</h2>
          <a href="#shop-all" className="link-group a" style={{fontWeight: 700, borderBottom: '2px solid var(--primary-yellow)', color: 'black', textDecoration: 'none'}}>전체보기</a>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="badge">{product.tag}</div>
              <div className="product-image-wrapper">
                <img src={product.img} alt={product.name} />
              </div>
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <div className="product-price">{product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="custom" className="custom-banner">
        <div className="custom-banner-content">
          <h2><span className="highlight">POD</span> 커스텀,<br/>더 쉽고 완벽하게.</h2>
          <p style={{fontSize: '1.2rem', marginBottom: '2.5rem', opacity: 0.8}}>20가지 이상의 베이스 컬러와 프리미엄 헤비웨이트 원단 중 선택하세요. 미니멀한 타이포그래피부터 예술적인 라인 아트까지 무엇이든 가능합니다.</p>
          <a href="#try-now" className="btn-primary" style={{backgroundColor: 'var(--primary-yellow)', color: 'var(--dark-bg)'}}>커스터마이저 시작하기</a>
        </div>
        <div className="custom-banner-image">
          <img src="/images/design_your_own_png_1775024491401.png" alt="디자인 작업 공간" />
        </div>
      </section>

      <section className="section" style={{textAlign: 'center'}}>
        <h2 style={{fontSize: '4rem', marginBottom: '1rem'}}>함께 만드는 룩.</h2>
        <p style={{color: 'var(--text-muted)', fontSize: '1.2rem'}}>@CUSTOM_LOOKS_OFFICIAL</p>
      </section>
    </main>
  );
}

export default Body;
