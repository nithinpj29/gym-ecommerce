import "../styles/home.css";

export default function Home() {
  return (
    <div>
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="logo">ATHLETE ELITE</div>

          <div className="menu">
            <a href="#">Shop All</a>
            <a href="#">Supplements</a>
            <a href="#">Apparel</a>
            <a href="#">Equipment</a>
          </div>
        </div>
      </header>

      <div className="container" style={{ display: "flex", gap: "40px", marginTop: "40px" }}>
        
        {/* Sidebar */}
        <div className="sidebar">
          <h3 className="filter-title">Size</h3>

          <div className="size-grid">
            <div className="size-btn">S</div>
            <div className="size-btn">M</div>
            <div className="size-btn">L</div>
          </div>
        </div>

        {/* Products */}
        <div className="products">
          <div className="product-card">
            <div className="image-wrapper">
              <img className="product-img main-img" src="https://images.pexels.com/photos/14433550/pexels-photo-14433550.jpeg" />
              <img className="product-img hover-img" src="https://images.pexels.com/photos/13779252/pexels-photo-13779252.jpeg" />

              <div className="quick-add">
                <p style={{ textAlign: "center", color: "white" }}>
                  Quick Add
                </p>
              </div>
            </div>

            <div className="product-title">
              Elite Alpha Compression Tee
            </div>

            <div className="price">$55.00</div>
          </div>
          //
          <div className="product-card">
            <div className="image-wrapper">
              <img className="product-img main-img" src="https://images.pexels.com/photos/14433550/pexels-photo-14433550.jpeg" />
              <img className="product-img hover-img" src="https://images.pexels.com/photos/13779252/pexels-photo-13779252.jpeg" />

              <div className="quick-add">
                <p style={{ textAlign: "center", color: "white" }}>
                  Quick Add
                </p>
              </div>
            </div>

            <div className="product-title">
              Elite Alpha Compression Tee
            </div>

            <div className="price">$55.00</div>
          </div>
        </div>
      </div>
    </div>
  );
}
