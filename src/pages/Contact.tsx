import { useTranslation } from 'react-i18next'
import Card from '../components/Card'
import Button from '../components/Button'
import './Contact.css'

export default function Contact() {
  const { t } = useTranslation()

  const contactInfo = [
    {
      icon: '📍',
      title: 'Dirección',
      content: 'Calle Principal 123, Ciudad del Rock, País 12345'
    },
    {
      icon: '📞',
      title: 'Teléfono',
      content: '+34 666 777 888'
    },
    {
      icon: '✉️',
      title: 'Email',
      content: 'info@metalrockstore.com'
    },
    {
      icon: '⏰',
      title: 'Horario',
      content: 'Lunes - Sábado: 10:00 - 20:00 🤘'
    }
  ]

  return (
    <div className="contact">
      <div className="contact-header">
        <h1>{t('contact.title')}</h1>
        <p>{t('contact.description')}</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Información de Contacto</h2>
          <div className="info-cards">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                icon={info.icon}
                title={info.title}
                description={info.content}
                className="info-card"
              />
            ))}
          </div>
        </div>

        <div className="contact-form-section">
          <Card
            title="Envíanos un Mensaje"
            description="¿Preguntas? ¡Nos encanta hablar de música!"
          >
            <form className="quick-form">
              <input
                type="text"
                placeholder="Tu nombre"
                required
              />
              <input
                type="email"
                placeholder="Tu email"
                required
              />
              <textarea
                placeholder="Tu mensaje (ej: preguntas sobre productos, opiniones, etc)"
                rows={5}
                required
              ></textarea>
              <Button variant="primary" type="submit" fullWidth>
                Enviar Mensaje
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <section className="map-section">
        <h2>Visítanos</h2>
        <div className="map-placeholder">
          <p>🗺️ Ubicación: En el corazón del rock global 🌍</p>
        </div>
      </section>

      <section className="team-section">
        <h2>Nuestro Equipo de Rockers 🎸</h2>
        <div className="team-grid">
          <Card
            icon="🎸"
            title="Especialista Heavy Metal"
            description="Experto en todos los clásicos y novedades del metal puro"
            className="team-card"
          />
          <Card
            icon="🎼"
            title="Gestor Symphonic"
            description="Apasionado por la épica orquestada y voces operísticas"
            className="team-card"
          />
          <Card
            icon="🎭"
            title="Curator Rock"
            description="Conocedor de rock alternativo, progresivo y experimental"
            className="team-card"
          />
        </div>
      </section>
    </div>
  )
}
