function ListRow({ coin, isWatchlisted, onToggleWatchlist, onNavigate }) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <tr class="coin-list-row">
      <td class="td-coin-info" onClick={() => onNavigate(`/coin/${coin.id}`)}>
        <img src={coin.image} alt={coin.name} class="coin-logo-sm" />
        <div class="coin-name-symbol-inline">
          <span class="coin-symbol">{coin.symbol.toUpperCase()}</span>
          <span class="coin-name">{coin.name}</span>
        </div>
      </td>

      <td>
        <div class={`price-chip ${isPositive ? 'chip-green' : 'chip-red'}`}>
          {isPositive ? '+' : ''}{coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : 0}%
        </div>
      </td>

      <td class={`td-price ${isPositive ? 'text-green' : 'text-red'}`} onClick={() => onNavigate(`/coin/${coin.id}`)}>
        ${coin.current_price ? coin.current_price.toLocaleString() : '0.00'}
      </td>

      <td class="td-metric" onClick={() => onNavigate(`/coin/${coin.id}`)}>
        ${coin.total_volume ? coin.total_volume.toLocaleString() : '0'}
      </td>

      <td class="td-metric" onClick={() => onNavigate(`/coin/${coin.id}`)}>
        ${coin.market_cap ? coin.market_cap.toLocaleString() : '0'}
      </td>

      <td class="td-action">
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
      </td>
    </tr>
  );
}
