function App() {
  const [currentPath, setCurrentPath] = React.useState(() => {
    return window.location.hash.replace('#', '') || '/';
  });

  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.replace('#', '') || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  // Route matching
  const renderCurrentPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <Home onNavigate={navigate} />;
    } else if (currentPath === '/dashboard') {
      return <Dashboard onNavigate={navigate} />;
    } else if (currentPath === '/compare') {
      return <Compare onNavigate={navigate} />;
    } else if (currentPath === '/watchlist') {
      return <Watchlist onNavigate={navigate} />;
    } else if (currentPath.startsWith('/coin/')) {
      const coinId = currentPath.split('/coin/')[1];
      return <CoinDetail coinId={coinId} onNavigate={navigate} />;
    } else {
      return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div class="app-container">
      <Header currentPath={currentPath} onNavigate={navigate} />
      <main class="main-content">
        {renderCurrentPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
