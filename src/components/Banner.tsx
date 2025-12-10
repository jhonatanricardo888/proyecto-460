import { useState, useEffect } from 'react'
import './Banner.css'
import banner1 from '../assets/banners/imagen1.jpg'
import banner2 from '../assets/banners/imagen2.jpg'
import banner3 from '../assets/banners/imagen3.jpg'

interface BannerProps {
  title: string
  subtitle: string
  cta?: {
    text: string
    onClick: () => void
  }
}

export default function Banner({ title, subtitle, cta }: BannerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const bannerImages = [banner1, banner2, banner3]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % bannerImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [bannerImages.length])

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${bannerImages[currentImageIndex]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="banner-overlay"></div>
      <div className="banner-content">
        <h1 className="banner-title">{title}</h1>
        <p className="banner-subtitle">{subtitle}</p>
        {cta && (
          <button className="banner-cta" onClick={cta.onClick}>
            {cta.text} →
          </button>
        )}
      </div>
      <div className="banner-dots">
        {bannerImages.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  )
}
