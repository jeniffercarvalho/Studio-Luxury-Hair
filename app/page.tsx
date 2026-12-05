import { ContactForm } from '@/components/contact-form'
import { developerInstagramUrl } from '@/lib/site'
import { HeroCarousel } from '@/components/hero-carousel'
import { whatsappLink } from '@/lib/whatsapp'
import { ArrowDown, ArrowRight, Gem, Heart, MessageCircle } from 'lucide-react'
import { Header } from '@/components/site-header'
import { SectionReveal } from '@/components/section-reveal'
import { ImageCarousel } from '@/components/image-carousel'

// SERVIÇOS: edite aqui o nome, a descrição e a foto de cada técnica.
const services = [
  {
    title: 'Mega Hair',
    description:
      'Alongamento e volume com resultado natural, valorizando a beleza dos seus fios.',
    image: '/images/services-hair.webp',
    alt: 'Cabelo longo e ondulado com alongamento',
    position: 'center 44%',
  },
  {
    title: 'Fita Adesiva',
    description:
      'Praticidade, conforto e acabamento discreto, com fixação segura e duradoura.',
    image: '/images/tape-extensions.webp',
    alt: 'Fita adesiva aplicada a uma mecha de cabelo',
    position: 'center',
  },
  {
    title: 'Ponto Americano',
    description:
      'Uma técnica versátil que proporciona volume e comprimento com segurança.',
    image: '/images/american-extensions.webp',
    alt: 'Fileira de extensões na técnica de ponto americano',
    position: 'center',
  },
  {
    title: 'Tecim​​ento Próprio Exclusivo',
    description:
      'Método personalizado, com acabamento natural e integração aos seus fios.',
    image: '/images/details-hair.webp',
    alt: 'Detalhe da fixação de uma extensão capilar',
    position: 'right center',
  },
]

function ContactLink({
  children,
  className = '',
  interest,
}: {
  children: React.ReactNode
  className?: string
  interest: Parameters<typeof whatsappLink>[0]
}) {
  return (
    <a
      className={className}
      href={whatsappLink(interest)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <>
      <SectionReveal />
      <Header />
      <main>
        <div className="home-opening">
          <section className="hero">
            <HeroCarousel />
            <div className="container hero-content">
              <div className="hero-copy">
                <div className="hero-kicker">ESPECIALISTA EM</div>
                <h1>
                  Mega <em>Hair</em>
                </h1>
                <span className="gold-stroke" aria-hidden="true" />
                <p>
                  Alongamento, volume e transformação com resultado natural e
                  elegante.
                </p>
                <ContactLink className="button" interest="booking">
                  <MessageCircle size={20} /> Agende seu atendimento{' '}
                  <ArrowRight size={17} />
                </ContactLink>
                <a className="hero-discover" href="#servicos">
                  Conheça nossas técnicas <ArrowDown size={15} />
                </a>
              </div>
            </div>
          </section>

          <section
            id="diferenciais"
            className="benefits"
            aria-label="Nossos diferenciais"
          >
            <div className="container benefits-grid">
              <div>
                <Gem aria-hidden="true" />
                <p>
                  <strong>Resultado natural</strong>
                  <span>e sofisticado</span>
                </p>
              </div>
              <div>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20c-3.5-2.3-5.5-5.2-5.5-8.2 0-3 2-5.6 5.5-8.8 3.5 3.2 5.5 5.8 5.5 8.8 0 3-2 5.9-5.5 8.2Z" />
                  <path d="M6.6 10.8C5 9.7 3.5 9.1 2 9c0 6.8 3.7 11 10 11s10-4.2 10-11c-1.5.1-3 .7-4.6 1.8" />
                </svg>
                <p>
                  <strong>Técnicas seguras</strong>
                  <span>e de alta qualidade</span>
                </p>
              </div>
              <div>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <circle cx="5.5" cy="18.5" r="3" />
                  <circle cx="18.5" cy="18.5" r="3" />
                  <path d="M7.6 16.4 20 4M16.4 16.4 4 4" />
                </svg>
                <p>
                  <strong>Foco na saúde</strong>
                  <span>dos seus fios</span>
                </p>
              </div>
              <div>
                <Heart aria-hidden="true" />
                <p>
                  <strong>Atendimento</strong>
                  <span>personalizado</span>
                </p>
              </div>
            </div>
          </section>
        </div>

        <section id="servicos" className="services section-pad">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">BELEZA COM NATURALIDADE</span>
              <h2>Serviços e Técnicas</h2>
              <p>
                Conheça as técnicas que oferecemos para garantir o alongamento e
                o volume ideal para o seu estilo, com naturalidade e segurança.
              </p>
            </div>
            <ImageCarousel label="Serviços e técnicas" variant="services">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-image">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: service.position }}
                    />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </ImageCarousel>
            <div className="services-cta">
              <span>Quer ajuda para escolher a técnica ideal?</span>
              <ContactLink className="button" interest="services">
                <MessageCircle size={16} /> Fale com a especialista
              </ContactLink>
            </div>
          </div>
        </section>

        {/* RESULTADOS: cada figure dentro do carrossel é um item de antes e depois. */}
        <section id="resultados" className="results section-pad">
          <div className="container">
            <div className="section-heading results-heading">
              <span className="eyebrow">CADA DETALHE FAZ A DIFERENÇA</span>
              <h2>Resultados que Transformam</h2>
              <p>
                Veja a diferença que o alongamento pode fazer no seu cabelo.
              </p>
              <p className="results-disclosure">
                Transformações ilustrativas geradas por IA.
              </p>
            </div>
            <div className="results-layout">
              <ImageCarousel label="Antes e depois" variant="results">
                <figure className="comparison">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={720}
                    src="/images/resultado-loiro-mel.webp"
                    alt="Comparação ilustrativa de cabelo na altura dos ombros e cabelo longo com ondas em tons de mel"
                  />
                  <span className="comparison-label before">Antes</span>
                  <span className="comparison-label after">Depois</span>
                </figure>
                <figure className="comparison">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={720}
                    src="/images/resultado-castanho.webp"
                    alt="Comparação ilustrativa de cabelo castanho na altura dos ombros e cabelo longo e ondulado"
                  />
                  <span className="comparison-label before">Antes</span>
                  <span className="comparison-label after">Depois</span>
                </figure>
                <figure className="comparison">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={720}
                    src="/images/resultado-cacheado.webp"
                    alt="Comparação ilustrativa de cachos na altura dos ombros e cachos mais longos e volumosos"
                  />
                  <span className="comparison-label before">Antes</span>
                  <span className="comparison-label after">Depois</span>
                </figure>
              </ImageCarousel>
              <div className="results-copy">
                <span className="eyebrow">MEGA HAIR</span>
                <h3>
                  Mais volume, comprimento e <em>beleza natural</em>
                </h3>
                <span className="gold-stroke" aria-hidden="true" />
                <p>
                  Fios mais longos e cheios, com movimento e acabamento natural.
                </p>
                <ContactLink
                  className="button results-contact"
                  interest="results"
                >
                  <MessageCircle size={16} /> Quero esse resultado{" "}
                  <ArrowRight size={15} />
                </ContactLink>
              </div>
            </div>
          </div>
        </section>

        {/* CURSOS: atualize a descrição e a lista de técnicas deste bloco. */}
        <section
          id="cursos"
          className="courses"
          aria-labelledby="courses-title"
        >
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">CURSOS</span>
              <h2 id="courses-title">Curso de Mega Hair</h2>
              <p>
                Aprenda na prática com uma modelo real e treinamento
                supervisionado.
              </p>
            </div>
            <div className="courses-content">
              <ul
                className="courses-techniques"
                aria-label="Técnicas ensinadas"
              >
                <li>Ponto Americano</li>
                <li>Fita Adesiva</li>
                <li>Ponto Embutido</li>
                <li>Ponto Duplo</li>
              </ul>
              <a
                className="button"
                href={whatsappLink('courses')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> Consultar valores
              </a>
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="contact"
          aria-labelledby="contact-title"
        >
          <div className="container contact-inner contact-with-form">
            <div className="contact-copy">
              <span className="eyebrow">VAMOS CONVERSAR?</span>
              <h2 id="contact-title">
                Vamos transformar
                <br />
                <em>o seu visual?</em>
              </h2>
              <p>
                Fale com a gente e tire suas dúvidas sobre a técnica ideal para
                o seu cabelo.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-inner">
          <div className="footer-signature">
            <a href="#inicio" className="luxury-footer-brand">
              <img
                className="luxury-brand-image"
                src="/images/studio-luxury-hair-logo-transparente.webp"
                alt="Studio Luxury Hair — Especialistas em Mega Hair"
                width={1600}
                height={533}
              />
            </a>
            <span>Projeto conceitual de portfólio.</span>
          </div>
          <p className="footer-credit">
            Desenvolvido por{' '}
            <strong>
              <a
                href={developerInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SD Soluções Digitais no Instagram"
              >
                SD Soluções Digitais
              </a>
            </strong>
          </p>
          <div
            className="footer-social"
            role="group"
            aria-label="Redes sociais"
          >
            <a
              href={developerInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da SD Soluções Digitais"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/instagram/mono.svg"
                alt=""
              />
            </a>
            <span role="img" aria-label="Facebook, perfil não informado">
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/facebook/mono.svg"
                alt=""
              />
            </span>
            <a
              href={whatsappLink('general')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar pelo WhatsApp"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/whatsapp/mono.svg"
                alt=""
              />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
