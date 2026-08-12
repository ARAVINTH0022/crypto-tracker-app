function Footer({ onNavigate }) {
  return (
    <footer class="crypto-footer">
      <div class="footer-container">
        <a href="#" class="brand-logo" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>
          CryptoTracker<span class="blue-dot">.</span>
        </a>

        <p class="copyright-text">&copy; 2026 CryptoTracker Inc. All rights reserved.</p>

        <div class="social-icons">
          <a href="#" onClick={(e) => e.preventDefault()}><i class="fa-brands fa-facebook"></i></a>
          <a href="#" onClick={(e) => e.preventDefault()}><i class="fa-brands fa-twitter"></i></a>
          <a href="#" onClick={(e) => e.preventDefault()}><i class="fa-brands fa-instagram"></i></a>
          <a href="#" onClick={(e) => e.preventDefault()}><i class="fa-brands fa-github"></i></a>
        </div>
      </div>
    </footer>
  );
}
