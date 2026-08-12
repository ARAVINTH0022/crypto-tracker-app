function Watchlist({ onNavigate }) {
  const [watchlist, setWatchlist] = React.useState(() => {
    return JSON.parse(localStorage.getItem('crypto_watchlist')) || ['bitcoin', 'ethereum'];
  });

  const watchlistedCoins = defaultCoinsList.filter(c => watchlist.includes(c.id));

  const handleRemoveFromWatchlist = (id) => {
    const updated = watchlist.filter(item => item !== id);
    setWatchlist(updated);
    localStorage.setItem('crypto_watchlist', JSON.stringify(updated));
  };

  return (
    <div class="watchlist-page-container">
      <h2 class="page-title"><i class="fa-solid fa-star text-warning"></i> My Crypto Watchlist</h2>
      <p class="page-subtitle">Your bookmarked cryptocurrencies saved locally in your browser.</p>

      {watchlistedCoins.length > 0 ? (
        <div class="coins-grid">
          {watchlistedCoins.map(coin => (
            <GridCard
              key={coin.id}
              coin={coin}
              isWatchlisted={true}
              onToggleWatchlist={() => handleRemoveFromWatchlist(coin.id)}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ) : (
        <div class="empty-watchlist">
          <p>Your watchlist is currently empty.</p>
          <CustomButton text="Explore Dashboard" onClick={() => onNavigate('/dashboard')} />
        </div>
      )}
    </div>
  );
}
