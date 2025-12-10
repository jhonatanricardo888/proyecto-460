import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Banner from '../components/Banner'
import Card from '../components/Card'
import Button from '../components/Button'
import './Home.css'

export default function Home() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleBannerCTA = () => {
    navigate('/services')
  }

  return (
    <div className="home">
      <Banner
        title={t('home.title')}
        subtitle={t('home.subtitle')}
        cta={{
          text: t('home.cta'),
          onClick: handleBannerCTA
        }}
      />

      <section className="intro-section">
        <h2>Nuestros productos</h2>
        <p>Tenemos discos originales, instrumentos de calidad y vestuario para varones y mujeres.</p>
      </section>

      <div className="cards-grid">
        <Card
          icon="🎸"
          title="Géneros musicales"
          description="Explora todos los géneros metal y rock que ofrecemos."
        >
          <Button variant="primary" size="small" onClick={() => navigate('/services')}>
            Ver más
          </Button>
        </Card>

        <Card
          icon="🎹"
          title="Instrumentos musicales"
          description="Descubre nuestra selección de instrumentos de calidad para músicos de todos los niveles."
        >
          <Button variant="secondary" size="small" onClick={() => navigate('/instruments')}>
            Ver más
          </Button>
        </Card>

        <Card
          icon="🕶️"
          title="Moda heavy metal"
          description="Ropa y accesorios auténticos para hombres y mujeres con estilo metalero."
        >
          <Button variant="accent" size="small" onClick={() => navigate('/fashion')}>
            Ver más
          </Button>
        </Card>
      </div>

      <section className="cta-section">
        <h2>¿Listo para rockear? 🤘</h2>
        <p>Haz tu compra ahora y obtén el mejor contenido metal y rock</p>
        <Button variant="primary" size="large" onClick={() => navigate('/form')}>
          {t('form.title')}
        </Button>
      </section>
    </div>
  )
}
