function GridCard({ coin, isWatchlisted, onToggleWatchlist, onNavigate }) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <div class={`coin-grid-card ${isPositive ? 'positive-card' : 'negative-card'}`}>
      <div class="card-top-row">
        <div class="coin-info-left" onClick={() => onNavigate(`/coin/${coin.id}`)}>
          <img src={coin.image} alt={coin.name} class="coin-logo" />
          <div class="coin-name-symbol">
            <span class="coin-symbol">{coin.symbol.toUpperCase()}</span>
            <span class="coin-name">{coin.name}</span>
          </div>
        </div>

        {/* Watchlist Bookmark Star Icon */}
        <button
          class={`watchlist-star-btn ${isWatchlisted ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(coin.id);
          }}
          title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
        >
          <i class={`fa-${isWatchlisted ? 'solid' : 'regular'} fa-star`}></i>
        </button>
      </div>

      {/* 24h Price Change Percentage Badge */}
      <div class="price-chip-container">
        <div class={`price-chip ${isPositive ? 'chip-green' : 'chip-red'}`}>
          {isPositive ? '+' : ''}{coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : 0}%
        </div>
        <div class={`price-chip-icon ${isPositive ? 'icon-green' : 'icon-red'}`}>
          <i class={`fa-solid ${isPositive ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`}></i>
        </div>
      </div>

      {/* Coin Metrics */}
      <div class="coin-metrics" onClick={() => onNavigate(`/coin/${coin.id}`)}>
        <h3 class={`current-price ${isPositive ? 'text-green' : 'text-red'}`}>
          ${coin.current_price ? coin.current_price.toLocaleString() : '0.00'}
        </h3>
        <p class="metric-item">
          <span>Total Volume :</span> ${coin.total_volume ? coin.total_volume.toLocaleString() : '0'}
        </p>
        <p class="metric-item">
          <span>Market Cap :</span> ${coin.market_cap ? coin.market_cap.toLocaleString() : '0'}
        </p>
      </div>
    </div>
  );
}
