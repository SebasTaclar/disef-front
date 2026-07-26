<template>
  <main class="servicios-page">
    <section class="srv-main">
      <div class="srv-main-inner">
        <div class="srv-hero-left">
          <img class="srv-hero-bg" src="https://res.cloudinary.com/dlwzazojt/image/upload/v1785030053/ChatGPT_Image_25_jul_2026_20_40_05_cdrwud.png" alt="Técnico industrial trabajando en tablero eléctrico" />
          <div class="srv-hero-overlay"></div>
          <div class="srv-hero-content">
          <div class="srv-logo">
            <span class="srv-logo-d">DISE<span class="srv-logo-f">F</span></span>
            <span class="srv-logo-sub">COMERCIALIZADORA INDUSTRIAL</span>
          </div>

            <h1 class="srv-hero-title">
              Soluciones <strong>integrales</strong><br />
              para la <strong>continuidad, seguridad</strong><br />
              y <strong>eficiencia</strong> de tus operaciones.
            </h1>
            <div class="srv-hero-line"></div>

            <p class="srv-hero-text">
              En Comercializadora Industrial DISEF S.A.S ofrecemos soluciones integrales para la industria, el sector
              comercial y residencial, combinando experiencia técnica, mantenimiento especializado, soluciones eléctricas
              y servicios de diagnóstico y reparación de equipos.
            </p>

            <p class="srv-hero-text">
              Nuestro propósito es brindar soluciones confiables, eficientes y adaptadas a las necesidades de cada cliente,
              contribuyendo a la continuidad de sus operaciones, la seguridad de sus instalaciones y el óptimo
              funcionamiento de sus equipos.
            </p>
          </div>
        </div>

        <div class="srv-cards-grid">
          <div class="srv-service-card" v-for="(svc, i) in mainServices" :key="i">
            <div class="srv-card-head">
              <div class="srv-service-icon" v-html="svc.icon"></div>
              <div class="srv-service-num">{{ i + 1 }}</div>
            </div>
            <h3 class="srv-service-title">{{ svc.title }}</h3>
            <p class="srv-service-text">{{ svc.text }}</p>
            <ul class="srv-service-list">
              <li v-for="(item, j) in svc.items" :key="j">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>



    <section class="srv-security">
      <div class="srv-security-inner">
        <div class="srv-security-images">
          <img src="https://res.cloudinary.com/dlwzazojt/image/upload/v1785035970/ChatGPT_Image_25_jul_2026_22_19_21_k1uo1f.png" alt="Equipos de seguridad y herramientas para trabajos eléctricos" />
        </div>
        <div class="srv-security-card">
          <div class="srv-security-card-icon" v-html="iconShieldCheck"></div>
          <h2 class="srv-security-title">Seguridad y confiabilidad para trabajos eléctricos</h2>
          <p class="srv-security-text">
            Facilitamos a nuestros clientes la gestión de sus equipos y elementos de protección
            individual, mediante la gestión de programas de inspección y
            mantenimiento a los trabajadores que desarrollan actividades con riesgo eléctrico.
          </p>
        </div>
      </div>
    </section>

    <section class="srv-benefits">
      <div class="srv-benefits-bar">
        <template v-for="(b, i) in benefits" :key="i">
          <div class="srv-benefit">
            <div class="srv-benefit-icon" v-html="b.icon"></div>
            <div class="srv-benefit-info">
              <h4 class="srv-benefit-title">{{ b.title }}</h4>
              <p class="srv-benefit-text">{{ b.text }}</p>
            </div>
          </div>
          <div v-if="i < benefits.length - 1" class="srv-benefit-sep"></div>
        </template>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
defineOptions({ name: 'ServiciosPage' })

const iconWrench = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
const iconNetwork = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="16" y="2" width="6" height="6" rx="1"/><rect x="9" y="16" width="6" height="6" rx="1"/><path d="M5 8v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M12 11v5"/></svg>`
const iconMultimeter = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 6v2"/><path d="M8 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M16 18h.01"/><path d="M12 10v8"/><path d="M9 14l3 4 3-4"/></svg>`
const iconTest = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15l2 2 4-4"/></svg>`

const iconShieldCheck = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`
const iconCog = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
const iconAward = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`
const iconHeadset = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
const iconHandshake = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 17l-2 2-4-4 3.5-3.5L8 10l4 4 6-6.5L20 8l-3 3.5L14 15z"/><path d="M2 7l4.5 4.5"/><path d="M22 7l-4.5 4.5"/><path d="M6.5 11.5L2 16"/><path d="M17.5 11.5L22 16"/></svg>`

const mainServices = [
  {
    icon: iconWrench,
    title: 'Mantenimiento Industrial y Comercial',
    text: 'Ofrecemos servicios especializados de mantenimiento preventivo y correctivo, diseño, montaje y puesta en marcha de equipos y sistemas industriales y comerciales.',
    items: [
      'Sistemas UPS y respaldo de energía.',
      'Plantas eléctricas diésel y gasolina.',
      'Motobombas y bombas hidráulicas.',
      'Sistemas de presión constante.',
      'Diseño y montaje de tableros eléctricos.',
      'Sistemas de control (relés y contactores).',
      'Arranques suaves.',
      'Variadores de velocidad.',
      'Sistemas de alternación de equipos.',
      'Transferencias eléctricas manuales y automáticas (contactoras).',
      'Transferencias motorizadas.',
      'Sistemas de energía solar con acumulación mediante baterías.',
      'Sistemas solares con inyección de energía a la red.',
    ],
  },
  {
    icon: iconNetwork,
    title: 'Diseño y Mantenimiento de Redes Eléctricas y Cableado Estructurado',
    text: 'Desarrollamos soluciones para el diseño, instalación, adecuación y mantenimiento de redes eléctricas en proyectos residenciales, comerciales e industriales.',
    items: [
      'Diseño de redes eléctricas.',
      'Instalación y montaje de redes eléctricas.',
      'Mantenimiento preventivo y correctivo.',
      'Adecuación de instalaciones eléctricas.',
      'Diagnóstico y solución de fallas.',
      'Redes eléctricas residenciales.',
      'Redes eléctricas comerciales.',
      'Redes eléctricas industriales.',
      'Instalación y adecuación de redes de cableado estructurado.',
    ],
  },
  {
    icon: iconMultimeter,
    title: 'Mantenimiento y Reparación de Equipos de Medición Industrial',
    text: 'Prestamos servicios especializados de diagnóstico, mantenimiento y reparación de instrumentos y equipos de medición utilizados en telecomunicaciones, electrónica, mantenimiento industrial y sistemas eléctricos de potencia.',
    items: [
      'Megóhmetros (Meggers).',
      'Medidores de resistencia de tierra o teluémetros.',
      'Pinzas voltimétricas.',
      'Equipos de medición para sistemas eléctricos.',
      'Instrumentos electrónicos de banco.',
      'Fuentes conmutadas industriales.',
      'Equipos e instrumentos para telecomunicaciones.',
      'Instrumentos especializados de medición eléctrica y electrónica.',
    ],
  },
  {
    icon: iconTest,
    title: 'Ensayos y Pruebas Dieléctricas',
    text: 'A través de una alianza estratégica con un laboratorio especializado, facilitamos el acceso de nuestros clientes a servicios de ensayos, pruebas y verificación de elementos y equipos utilizados en trabajos eléctricos.',
    items: [
      'Guantes, mangas y mantas aislantes.',
      'Alfombras, tapetes y planchas aislantes.',
      'Pértigas, tubos y varas FRP.',
      'Calzado dieléctrico y cascos.',
      'Herramientas manuales aisladas.',
      'Detectores de alta tensión.',
      'Liners aislados y protectores plásticos.',
      'Puentes temporales de conexión a tierra.',
      'Dispositivos aéreos elevadores y giratorios montados en vehículos.',
      'Y más elementos para trabajos eléctricos.',
    ],
  },
]

const productImages = [
  { src: 'https://placehold.co/300x200/1a1a1a/ffffff?text=Cascos', alt: 'Cascos de seguridad' },
  { src: 'https://placehold.co/300x200/1a1a1a/ffffff?text=Botas', alt: 'Botas dieléctricas' },
  { src: 'https://placehold.co/300x200/1a1a1a/ffffff?text=Multímetros', alt: 'Multímetros digitales' },
  { src: 'https://placehold.co/300x200/1a1a1a/ffffff?text=Equipos', alt: 'Equipos de medición' },
]

const benefits = [
  {
    icon: iconShieldCheck,
    title: 'Experiencia y respaldo',
    text: 'Contamos con un equipo técnico especializado y aliados estratégicos que garantizan resultados confiables.',
  },
  {
    icon: iconCog,
    title: 'Soluciones integrales',
    text: 'Ofrecemos servicios, equipos y ensayos en un solo lugar para mayor eficiencia y ahorro de tiempo.',
  },
  {
    icon: iconAward,
    title: 'Calidad y cumplimiento',
    text: 'Trabajamos bajo normas técnicas nacionales e internacionales garantizando seguridad y calidad.',
  },
  {
    icon: iconHeadset,
    title: 'Asesoría personalizada',
    text: 'Brindamos acompañamiento profesional para recomendar la mejor solución para cada necesidad.',
  },
  {
    icon: iconHandshake,
    title: 'Compromiso y confianza',
    text: 'Nos comprometemos con la continuidad operativa y el éxito de nuestros clientes en cada proyecto.',
  },
]
</script>

<style scoped>
.srv-main {
  background: #f7f8fa;
}

.srv-main-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  padding-top: 55px;
  grid-template-columns: 1.2fr 1.8fr;
  min-height: 580px;
}

.srv-hero-left {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.srv-hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.srv-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.55) 60%, rgba(0, 0, 0, 0.2) 100%);
}

.srv-hero-content {
  position: relative;
  z-index: 1;
  padding: 40px 32px;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.srv-logo {
  margin-bottom: 24px;
}

.srv-logo-d {
  display: block;
  font-size: 4rem;
  font-weight: 900;
  letter-spacing: 3px;
  color: var(--white);
  line-height: 1;
}

.srv-logo-f {
  color: #FFB300;
}

.srv-logo-sub {
  display: block;
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 4px;
  text-transform: uppercase;
}

.srv-hero-title {
  font-size: 1.85rem;
  font-weight: 400;
  line-height: 1.3;
  margin: 0 0 20px;
  color: var(--white);
}

.srv-hero-title strong {
  font-weight: 800;
  color: #FFB300;
}

.srv-hero-line {
  width: 50px;
  height: 3px;
  background: #FFB300;
  margin-bottom: 20px;
}

.srv-hero-text {
  font-size: 1.02rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.65);
  margin: 0 0 12px;
}

.srv-cards-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.srv-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 12px;
}

.srv-service-num {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #FFB300;
  color: #0b0b0b;
  font-size: 0.8rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.srv-service-card {
  background: var(--white);
  padding: 24px 22px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
}

.srv-service-icon {
  width: 44px;
  height: 44px;
  color: #FFB300;
}

.srv-service-icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.srv-service-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #111;
  margin: 0 0 8px;
  line-height: 1.3;
}

.srv-service-text {
  font-size: 0.78rem;
  line-height: 1.55;
  color: #555;
  margin: 0 0 10px;
}

.srv-service-list {
  list-style: none;
  padding: 0;
  margin: auto 0 0;
}

.srv-service-list li {
  font-size: 0.72rem;
  line-height: 1.45;
  color: #666;
  padding: 2px 0 2px 12px;
  position: relative;
}

.srv-service-list li::before {
  content: '\2022';
  position: absolute;
  left: 0;
  color: #FFB300;
  font-weight: 700;
}

.srv-products-strip {
  background: #e8e8e8;
  padding: 20px 0;
}

.srv-products-grid {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.srv-product-img {
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 3 / 2;
}

.srv-product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.srv-security {
  background: #f7f8fa;
  padding: 0 0 0px;
}

.srv-security-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 0;
  align-items: stretch;
}

.srv-security-images {
  overflow: hidden;
  border-radius: 12px 0 0 12px;
  height: 300px;
}

.srv-security-images img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.srv-security-card {
  background: #111111;
  border-radius: 0 12px 12px 0;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 300px;
  box-sizing: border-box;
}

.srv-security-card-icon {
  width: 40px;
  height: 40px;
  color: #F4B400;
  margin-bottom: 16px;
}

.srv-security-card-icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.srv-security-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--white);
  margin: 0 0 12px;
  line-height: 1.3;
}

.srv-security-text {
  font-size: 0.85rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.srv-benefits {
  padding: 40px 0;
  background: #ffffff;
}

.srv-benefits-bar {
  width: 100%;
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 22px;
  padding: 24px 32px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0;
  align-items: center;
}

.srv-benefit {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 0 8px;
  transition: transform 0.3s ease;
}

.srv-benefit:hover {
  transform: translateY(-3px);
}

.srv-benefit:hover .srv-benefit-icon {
  color: #FFD54F;
}

.srv-benefit:hover .srv-benefit-title {
  color: #FFD54F;
}

.srv-benefit-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  color: #F4B400;
  transition: color 0.3s ease;
}

.srv-benefit-icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.srv-benefit-info {
  min-width: 0;
}

.srv-benefit-title {
  font-size: 16px;
  font-weight: 700;
  color: #FFFFFF;
  margin: 0 0 2px;
  line-height: 1.25;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.srv-benefit-text {
  font-size: 12px;
  line-height: 1.5;
  color: #B5B5B5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.srv-benefit-sep {
  width: 1px;
  height: 50px;
  background: rgba(255, 255, 255, 0.12);
  justify-self: center;
}

@media (max-width: 1024px) {
  .srv-main-inner {
    grid-template-columns: 1fr;
  }

  .srv-hero-left {
    min-height: 400px;
  }

  .srv-hero-bg {
    object-position: center top;
  }

  .srv-cards-grid {
    grid-template-columns: 1fr 1fr;
  }

  .srv-security-inner {
    grid-template-columns: 1fr;
    padding: 0 24px;
  }

  .srv-security-images {
    border-radius: 12px 12px 0 0;
    height: 250px;
  }

  .srv-security-card {
    border-radius: 0 0 12px 12px;
    height: auto;
    padding: 28px 24px;
  }

  .srv-benefits-bar {
    grid-template-columns: repeat(2, 1fr);
    height: auto;
    padding: 28px 32px;
    gap: 24px;
  }

  .srv-benefit-sep {
    display: none;
  }
}

@media (max-width: 768px) {
  .srv-hero-title {
    font-size: 1.4rem;
  }

  .srv-hero-content {
    padding: 32px 24px;
  }

  .srv-cards-grid {
    grid-template-columns: 1fr;
  }

  .srv-products-grid {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 16px;
    gap: 12px;
  }

  .srv-benefits-bar {
    grid-template-columns: repeat(2, 1fr);
    height: auto;
    padding: 24px 20px;
    gap: 16px;
  }

  .srv-benefit-title {
    font-size: 14px;
    white-space: normal;
  }

  .srv-benefit-text {
    font-size: 11px;
  }

  .srv-benefits {
    padding: 32px 0;
  }
}

@media (max-width: 480px) {
  .srv-hero-left {
    min-height: 350px;
  }

  .srv-hero-content {
    padding: 24px 16px;
  }

  .srv-hero-title {
    font-size: 1.2rem;
  }

  .srv-hero-text {
    font-size: 0.78rem;
  }

  .srv-logo-d {
    font-size: 1.6rem;
  }

  .srv-products-grid {
    grid-template-columns: 1fr;
    padding: 0 16px;
  }

  .srv-benefits-bar {
    grid-template-columns: repeat(2, 1fr);
    height: auto;
    padding: 16px;
    border-radius: 16px;
    gap: 0;
  }

  .srv-benefit {
    padding: 10px 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .srv-benefit:nth-last-child(-n+3) {
    border-bottom: none;
  }

  .srv-benefit-sep {
    display: none;
  }

  .srv-benefit-icon {
    width: 32px;
    height: 32px;
  }

  .srv-benefit-icon svg {
    width: 18px;
    height: 18px;
  }

  .srv-benefit-title {
    font-size: 0.85rem;
  }

  .srv-benefit-text {
    font-size: 0.7rem;
  }

  .srv-security-inner {
    padding: 0 16px;
  }

  .srv-security-images {
    height: 180px;
  }

  .srv-security-card {
    padding: 24px 16px;
  }

  .srv-security-title {
    font-size: 1rem;
  }

  .srv-security-text {
    font-size: 0.8rem;
  }

  .srv-service-card {
    padding: 20px 16px;
  }

  .srv-service-title {
    font-size: 0.9rem;
  }
}
</style>
