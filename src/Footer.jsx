import Typography from "@mui/material/Typography";
import { LinkedIn, WhatsApp, Instagram } from "@mui/icons-material";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <Typography variant="body2" className="footer-text">
        🌤 Weather App © {new Date().getFullYear()} | Made with ❤️ using React + MUI
        <h2>Created By Deepak Kore</h2>
      </Typography>

      {/* ✅ Social Icons */}
      <div className="social-icons">
        <a href="https://wa.me/qr/RHOGD5YW2DJGH1" target="_blank" rel="noopener noreferrer">
          <WhatsApp className="icon whatsapp" />
        </a>
        <a href="https://www.linkedin.com/in/dipak-kore-4994a8248?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
          <LinkedIn className="icon linkedin" />
        </a>
        <a href="https://www.instagram.com/deepak_kore.102?utm_source=qr&igsh=Ymh6N2w2cmltMmsz" target="_blank" rel="noopener noreferrer">
          <Instagram className="icon instagram" />
        </a>
      </div>
    </footer>
  );
}
