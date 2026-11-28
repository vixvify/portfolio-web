export function SiteHeader() {
  return (
    <header className="site-header">
      <nav className="site-navigation" aria-label="Main navigation">
        {[
          { label: "Projects", href: "#projects" },
          { label: "Toolkit", href: "#stack" },
          { label: "About", href: "#about" },
          { label: "Contact", href: "#contact" },
        ].map((item) => (
          <a key={item.href} href={item.href} className="nav-link">
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-status">
        <span className="status-dot" />
        <span>Open to work</span>
      </div>
    </header>
  );
}
