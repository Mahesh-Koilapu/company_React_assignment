import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Store Locations", href: "/stores" },
    { label: "Privacy Policy", href: "/privacy" },
  ];

  const supportLinks = [
    { label: "Contact Support", href: "/contact" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "FAQ", href: "/faq" },
  ];

  const socialLinks = [
    {
      label: "Facebook",
      abbr: "FB",
      href: "https://facebook.com/luminastore",
      ariaLabel: "Follow us on Facebook",
    },
    {
      label: "Instagram",
      abbr: "IG",
      href: "https://instagram.com/luminastore",
      ariaLabel: "Follow us on Instagram",
    },
    {
      label: "Twitter",
      abbr: "TW",
      href: "https://twitter.com/luminastore",
      ariaLabel: "Follow us on Twitter",
    },
  ];

  const paymentMethods = [
    { label: "Visa", abbr: "VISA" },
    { label: "Mastercard", abbr: "MC" },
    { label: "PayPal", abbr: "PP" },
  ];

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container container">
        <div className="footer__main">
          {/* Brand Section */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo" aria-label="Lumina Store Home">
              <span className="footer__logo-icon" aria-hidden="true"></span>
              <span className="footer__logo-text">Lumina Store</span>
            </Link>
            <p className="footer__description">
              Your one-stop destination for premium modern goods. We source the
              finest materials to bring you quality products.
            </p>
          </div>

          {/* Company Links */}
          <nav className="footer__nav" aria-label="Company links">
            <h2 className="footer__nav-title">COMPANY</h2>
            <ul className="footer__nav-list">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer__nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support Links */}
          <nav className="footer__nav" aria-label="Support links">
            <h2 className="footer__nav-title">SUPPORT</h2>
            <ul className="footer__nav-list">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="footer__nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Section */}
          <div className="footer__connect">
            <h2 className="footer__nav-title">CONNECT</h2>
            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="footer__social-link"
                  aria-label={social.ariaLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.abbr}
                </a>
              ))}
            </div>

            <h2 className="footer__nav-title footer__payment-title">PAYMENT</h2>
            <div className="footer__payment">
              {paymentMethods.map((method) => (
                <span
                  key={method.label}
                  className="footer__payment-method"
                  aria-label={`We accept ${method.label}`}
                >
                  {method.abbr}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} <Link to="/">Lumina Store</Link> Inc. All rights
            reserved.
          </p>
          <div className="footer__bottom-links">
            <Link to="/privacy" className="footer__bottom-link">
              Privacy
            </Link>
            <Link to="/terms" className="footer__bottom-link">
              Terms
            </Link>
            <Link to="/sitemap" className="footer__bottom-link">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
