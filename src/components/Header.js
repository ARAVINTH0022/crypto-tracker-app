function Header({ currentPath, onNavigate }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Compare', path: '/compare' },
    { label: 'Watchlist', path: '/watchlist' },
    { label: 'Dashboard', path: '/dashboard' }
  ];

  return (
    <nav class="crypto-header">
      <div class="header-container">
        {/* Brand Logo */}
        <a href="#" class="brand-logo" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>
          CryptoTracker<span class="blue-dot">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <div class="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={`#${link.path}`}
              class={`nav-link ${currentPath === link.path ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate(link.path); }}
            >
              {link.label}
            </a>
          ))}
          <CustomButton
            text="Dashboard"
            onClick={() => onNavigate('/dashboard')}
          />
        </div>

        {/* Mobile Hamburger Menu Icon */}
        <button class="mobile-menu-btn" onClick={() => setDrawerOpen(!drawerOpen)}>
          <i class={`fa-solid ${drawerOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

        {/* Mobile Drawer Menu */}
        {drawerOpen && (
          <div class="mobile-drawer">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                class={`drawer-link ${currentPath === link.path ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                  setDrawerOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
            <CustomButton
              text="Dashboard"
              onClick={() => {
                onNavigate('/dashboard');
                setDrawerOpen(false);
              }}
            />
          </div>
        )}
      </div>
    </nav>
  );
}
