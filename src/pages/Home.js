function Home({ onNavigate }) {
  return (
    <div class="home-page-container">
      <div class="hero-flex-container">
        
        {/* Left Content Side */}
        <div class="hero-left-content">
          <h1 class="hero-heading heading-stroke">Track Crypto</h1>
          <h1 class="hero-heading heading-blue">Real Time.</h1>
          
          <p class="hero-description">
            Track crypto in real time via a powerful public API. Visit the dashboard to explore live prices, market caps, interactive statistics, and compare top cryptocurrencies instantly!
          </p>

          <div class="hero-btn-container">
            <CustomButton
              text="Dashboard"
              onClick={() => onNavigate('/dashboard')}
            />
            <CustomButton
              text="Share App"
              outline={true}
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'CryptoTracker', url: window.location.href });
                } else {
                  alert('Link copied to clipboard!');
                }
              }}
            />
          </div>
        </div>

        {/* Right Phone Animation Side */}
        <div class="hero-right-phone">
          <div class="gradient-glow"></div>
          <div class="phone-mockup-box">
            <div class="phone-screen-card">
              <div class="crypto-header-line">
                <i class="fa-brands fa-bitcoin crypto-icon-btc"></i>
                <div class="crypto-card-info">
                  <h4>Bitcoin (BTC)</h4>
                  <span class="green-percent">+4.25%</span>
                </div>
              </div>
              <div class="mock-chart-line"></div>
              <div class="crypto-card-price">$64,520.00</div>
            </div>

            <div class="phone-screen-card card-eth">
              <div class="crypto-header-line">
                <i class="fa-brands fa-ethereum crypto-icon-eth"></i>
                <div class="crypto-card-info">
                  <h4>Ethereum (ETH)</h4>
                  <span class="green-percent">+6.80%</span>
                </div>
              </div>
              <div class="mock-chart-line"></div>
              <div class="crypto-card-price">$3,480.50</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
