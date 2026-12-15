import Credentials from './Credentials'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <Credentials />
      <Link to="/">
        <img src={logo} alt="GreenWave Cleaning" className="footer-logo-img" />
      </Link>
      <p className="footer-copy">© 2026 GreenWave Cleaning LLC · Columbus · Delaware, Franklin, Marion &amp; Union Counties, OH</p>
      <ul className="footer-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/request-a-quote">Request a Quote</Link></li>
        <li><Link to="/terms">Terms</Link></li>
      </ul>
    </footer>
  )
}
