// Footer.jsx
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__logo">
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">RST!!</span>
          <span className="logo-bracket">/&gt;</span>
        </div>

        <p className="footer__copy">
          © {year} — Built with{" "}
          <span className="footer__heart">♥</span> using React
        </p>

        <div className="footer__socials">
          {[
            { href: "https://github.com/whorajtripathi", label: "GitHub" },
            { href: "https://linkedin.com/in/whorajtripathi", label: "LinkedIn" },
            { href: "https://instagram.com/whorajtripathi", label: "Instagram" },
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;  