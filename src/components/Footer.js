import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>NEW MADINA JEWELLERS</h3>
        <p>"We deal in all kinds of gold and silver jewellery"</p>
        <div className="contacts">
  <a href="tel:03123364988" className="contact-link">
    📞 03123364988
  </a>
  <a href="tel:03323472513" className="contact-link">
    📞 03323472513
  </a>
</div>
        <div className="dev-credit">
          © 2026 New Madina Jewellers | Serving with Trust
        </div>
      </div>
    </footer>
  );
};
export default Footer;