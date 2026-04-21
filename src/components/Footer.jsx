import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Zellyn</h3>
          <p>Beauty You Can Trust. Marketplace kecantikan terpercaya dengan semua seller terverifikasi dan produk ber-BPOM.</p>
        </div>
        <div className="footer-col">
          <h4>Belanja</h4>
          <Link to="/products">Semua Produk</Link>
          <Link to="/products?cat=Skincare">Skincare</Link>
          <Link to="/products?cat=Makeup">Makeup</Link>
          <Link to="/products?cat=Haircare">Haircare</Link>
          <Link to="/beauty-quiz">Beauty Quiz</Link>
        </div>
        <div className="footer-col">
          <h4>Seller</h4>
          <Link to="/seller/register">Mulai Berjualan</Link>
          <Link to="/seller/dashboard">Dashboard Seller</Link>
          <Link to="/seller/verification">Status Verifikasi</Link>
        </div>
        <div className="footer-col">
          <h4>Bantuan</h4>
          <a href="#">Pusat Bantuan</a>
          <a href="#">Cara Belanja</a>
          <a href="#">Kebijakan Pengembalian</a>
          <a href="#">Hubungi Kami</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Zellyn. All rights reserved. Beauty You Can Trust ✨</p>
      </div>
    </footer>
  );
}
