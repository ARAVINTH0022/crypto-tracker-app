function Compare({ onNavigate }) {
  const [coin1Id, setCoin1Id] = React.useState('bitcoin');
  const [coin2Id, setCoin2Id] = React.useState('ethereum');
  const [coin1, setCoin1] = React.useState(defaultCoinsList[0]);
  const [coin2, setCoin2] = React.useState(defaultCoinsList[1]);

  const handleSelectCoin1 = (id) => {
    setCoin1Id(id);
    const found = defaultCoinsList.find(c => c.id === id) || defaultCoinsList[0];
    setCoin1(found);
  };

  const handleSelectCoin2 = (id) => {
    setCoin2Id(id);
    const found = defaultCoinsList.find(c => c.id === id) || defaultCoinsList[1];
    setCoin2(found);
  };

  return (
    <div class="compare-page-container">
      <h2 class="page-title">Compare Cryptocurrencies</h2>
      <p class="page-subtitle">Select two cryptocurrencies to compare their market data and statistics side-by-side.</p>

      {/* Select Dropdowns */}
      <div class="compare-dropdowns">
        <div class="select-box">
          <label>Select Coin 1:</label>
          <select value={coin1Id} onChange={(e) => handleSelectCoin1(e.target.value)}>
            {defaultCoinsList.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.symbol.toUpperCase()})</option>
            ))}
          </select>
        </div>

        <div class="vs-badge">VS</div>

        <div class="select-box">
          <label>Select Coin 2:</label>
          <select value={coin2Id} onChange={(e) => handleSelectCoin2(e.target.value)}>
            {defaultCoinsList.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.symbol.toUpperCase()})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Side by Side Cards */}
      <div class="compare-grid">
        <div class="compare-card">
          <GridCard
            coin={coin1}
            isWatchlisted={false}
            onToggleWatchlist={() => {}}
            onNavigate={onNavigate}
          />
        </div>

        <div class="compare-card">
          <GridCard
            coin={coin2}
            isWatchlisted={false}
            onToggleWatchlist={() => {}}
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </div>
  );
}
