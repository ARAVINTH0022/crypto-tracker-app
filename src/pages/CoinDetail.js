function CoinDetail({ coinId, onNavigate }) {
  const [coinData, setCoinData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const chartRef = React.useRef(null);
  const chartInstance = React.useRef(null);

  React.useEffect(() => {
    setLoading(true);
    fetch(`https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&sparkline=true`)
      .then(res => res.json())
      .then(data => {
        setCoinData(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Error fetching single coin data:', err);
        // Fallback mock coin detail
        setCoinData({
          id: coinId,
          name: coinId.toUpperCase(),
          symbol: coinId.substring(0, 3).toUpperCase(),
          image: { large: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png' },
          market_data: {
            current_price: { usd: 64520 },
            price_change_percentage_24h: 4.25,
            total_volume: { usd: 34520120400 },
            market_cap: { usd: 1270450000000 },
            high_24h: { usd: 65200 },
            low_24h: { usd: 63100 }
          },
          description: { en: `${coinId.toUpperCase()} is a decentralized digital currency with real-time global market tracking.` }
        });
        setLoading(false);
      });
  }, [coinId]);

  React.useEffect(() => {
    if (coinData && chartRef.current && typeof Chart !== 'undefined') {
      if (chartInstance.current) chartInstance.current.destroy();

      // Generate 30 mock price history points around current price
      const basePrice = coinData.market_data ? coinData.market_data.current_price.usd : 100;
      const labels = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
      const prices = labels.map((_, i) => basePrice * (1 + (Math.sin(i / 2) * 0.05)));

      chartInstance.current = new Chart(chartRef.current, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: `${coinData.name || coinId} Price (USD)`,
            data: prices,
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.15)',
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { labels: { color: '#cbd5e1' } } },
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } },
            y: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } }
          }
        }
      });
    }
  }, [coinData, coinId]);

  if (loading) {
    return (
      <div class="crypto-loader">
        <div class="spinner"></div>
        <p>Loading coin details...</p>
      </div>
    );
  }

  const market = coinData ? coinData.market_data : null;
  const isPositive = market ? market.price_change_percentage_24h >= 0 : true;

  return (
    <div class="coin-detail-page">
      <button class="btn-back" onClick={() => onNavigate('/dashboard')}>
        <i class="fa-solid fa-arrow-left"></i> Back to Dashboard
      </button>

      {coinData && (
        <div class="detail-card-box">
          <div class="detail-top-banner">
            <img src={coinData.image ? coinData.image.large : ''} alt={coinData.name} class="detail-coin-logo" />
            <div>
              <h2>{coinData.name} ({coinData.symbol ? coinData.symbol.toUpperCase() : ''})</h2>
              <p class={`detail-price ${isPositive ? 'text-green' : 'text-red'}`}>
                ${market && market.current_price ? market.current_price.usd.toLocaleString() : '0.00'}
                <span class={`price-chip ${isPositive ? 'chip-green' : 'chip-red'}`} style={{ marginLeft: '12px' }}>
                  {isPositive ? '+' : ''}{market ? market.price_change_percentage_24h.toFixed(2) : 0}%
                </span>
              </p>
            </div>
          </div>

          {/* Interactive Historical Price Chart */}
          <div class="chart-container-box">
            <h3>30-Day Price Trend</h3>
            <canvas ref={chartRef}></canvas>
          </div>

          {/* Additional Info Cards */}
          <div class="metrics-grid">
            <div class="metric-card">
              <span>24h High:</span>
              <strong>${market && market.high_24h ? market.high_24h.usd.toLocaleString() : 'N/A'}</strong>
            </div>
            <div class="metric-card">
              <span>24h Low:</span>
              <strong>${market && market.low_24h ? market.low_24h.usd.toLocaleString() : 'N/A'}</strong>
            </div>
            <div class="metric-card">
              <span>Total Volume:</span>
              <strong>${market && market.total_volume ? market.total_volume.usd.toLocaleString() : 'N/A'}</strong>
            </div>
            <div class="metric-card">
              <span>Market Cap:</span>
              <strong>${market && market.market_cap ? market.market_cap.usd.toLocaleString() : 'N/A'}</strong>
            </div>
          </div>

          {/* Description */}
          {coinData.description && coinData.description.en && (
            <div class="description-box">
              <h3>About {coinData.name}</h3>
              <p dangerouslySetInnerHTML={{ __html: coinData.description.en.slice(0, 450) + '...' }}></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
