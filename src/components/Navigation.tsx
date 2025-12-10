import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'
import { useTheme } from '../App'
import './Navigation.css'

export default function Navigation() {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          🎸 MetalRock Store
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>
            {t('nav.home')}
          </Link>
          <Link to="/services" className="nav-link" onClick={closeMenu}>
            {t('nav.services')}
          </Link>
          <Link to="/instruments" className="nav-link" onClick={closeMenu}>
            {t('nav.instruments')}
          </Link>
          <Link to="/fashion" className="nav-link" onClick={closeMenu}>
            {t('nav.fashion')}
          </Link>
          <Link to="/form" className="nav-link" onClick={closeMenu}>
            {t('nav.form')}
          </Link>
          <Link to="/view-data" className="nav-link" onClick={closeMenu}>
            {t('nav.contact')}
          </Link>

          <div className="nav-controls">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <div className="language-selector">
              <button
                className={`lang-btn ${i18n.language === 'es' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('es')}
              >
                ES
              </button>
              <button
                className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('en')}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
