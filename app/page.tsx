import { ContactForm } from '@/components/contact-form'
import Link from 'next/link'
import { developerInstagramUrl } from '@/lib/site'
import { HeroCarousel } from '@/components/hero-carousel'
import { whatsappLink } from '@/lib/whatsapp'
import { ArrowDown, ArrowRight, CalendarDays, Gem, Heart, MessageCircle, CircleCheck, GraduationCap } from 'lucide-react'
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
    width: 512,
    height: 512,
  },
  {
    title: 'Fita Adesiva',
    description:
      'Praticidade, conforto e acabamento discreto, com fixação segura e duradoura.',
    image: '/images/tape-extensions.webp',
    alt: 'Fita adesiva aplicada a uma mecha de cabelo',
    width: 512,
    height: 512,
  },
  {
    title: 'Ponto Americano',
    description:
      'Uma técnica versátil que proporciona volume e comprimento com segurança.',
    image: '/images/american-extensions.webp',
    alt: 'Fileira de extensões na técnica de ponto americano',
    width: 512,
    height: 512,
  },
  {
    title: 'Tecimento Próprio Exclusivo',
    description:
      'Método personalizado, com acabamento natural e integração aos seus fios.',
    image: '/images/details-hair.webp',
    alt: 'Detalhe da fixação de uma extensão capilar',
    width: 512,
    height: 512,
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
      <main className="editorial-home">
        <div className="home-opening">
          <section className="hero">
            <HeroCarousel />
            <div className="container hero-content">
              <div className="hero-copy">
                <div className="hero-kicker">BELEZA, SAÚDE E NATURALIDADE</div>
                <h1>
                  Especialista em <em>Mega Hair</em>
                </h1>
                <span className="gold-stroke" aria-hidden="true" />
                <p>
                  Alongamento, volume e transformação com resultado natural e
                  elegante.
                </p>
                <Link className="button" href="/agendamento">
                  <CalendarDays size={20} aria-hidden="true" /> Agende seu atendimento{' '}
                  <ArrowRight size={17} />
                </Link>
                <a className="hero-discover" href="#servicos">
                  Conheça as técnicas <ArrowDown size={15} />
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
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
                  strokeLinecap="round"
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
              <span className="eyebrow">NOSSAS TÉCNICAS</span>
              <h2>Serviços personalizados para o <em>seu estilo</em></h2>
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
                      width={service.width}
                      height={service.height}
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
            
            <div className="results-layout">
              <ImageCarousel label="Antes e depois" variant="results">
                <figure className="comparison">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={1024}
                    height={512}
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
                    width={1024}
                    height={512}
                    src="/images/resultado-castanho.webp"
                    alt="Comparação ilustrativa de cabelo castanho na altura dos ombros e cabelo longo e liso"
                  />
                  <span className="comparison-label before">Antes</span>
                  <span className="comparison-label after">Depois</span>
                </figure>
                <figure className="comparison">
                  <img
                    loading="lazy"
                    decoding="async"
                    width={1024}
                    height={512}
                    src="/images/resultado-cacheado.webp"
                    alt="Comparação ilustrativa de cachos na altura dos ombros e cachos mais longos e volumosos"
                  />
                  <span className="comparison-label before">Antes</span>
                  <span className="comparison-label after">Depois</span>
                </figure>
              </ImageCarousel>
              <div className="results-copy">
                <span className="eyebrow">RESULTADOS ILUSTRATIVOS</span>
                <h2>Transformações que <em>inspiram</em></h2>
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
              <h2 id="courses-title">Curso de <br /><em>Mega Hair</em></h2>
              <p>
                Aprenda na prática, com metodologia real e acompanhamento especializado.
              </p>
            </div>
            <div className="courses-content">
              <ul
                className="courses-techniques"
                aria-label="Técnicas ensinadas"
              >
                <li><CircleCheck size={19} aria-hidden="true" /> Ponto Americano</li>
                <li><CircleCheck size={19} aria-hidden="true" /> Fita Adesiva</li>
                <li><CircleCheck size={19} aria-hidden="true" /> Ponto Embutido</li>
                <li><CircleCheck size={19} aria-hidden="true" /> Ponto Duplo</li>
              </ul>
              <a
                className="button"
                href={whatsappLink('courses')}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GraduationCap size={19} aria-hidden="true" /> Conhecer o curso
              </a>
            </div>
            <div className="course-photo-frame">
              <img className="course-photo" src="/images/course-salon-panoramico.webp" alt="Salão de beleza ilustrativo com estações de atendimento e espelhos dourados" width={1536} height={614} loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="contact"
          aria-labelledby="contact-title"
        >
          <div className="container contact-inner editorial-contact-cta">
            <div className="contact-copy">
              <h2 id="contact-title">
                Pronta para <em>transformar</em> o seu visual?
              </h2>
              <p>
                Fale com a gente, tire suas dúvidas e agende o seu atendimento.
              </p>
            </div>
            <ContactLink className="button contact-whatsapp" interest="general">
              <MessageCircle size={20} aria-hidden="true" /> Agendar pelo WhatsApp
            </ContactLink>
            <details className="editorial-contact-form"><summary>Prefere enviar uma solicitação?</summary><ContactForm /></details>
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
      <a className="floating-whatsapp" href={whatsappLink('general')} target="_blank" rel="noopener noreferrer" aria-label="Falar pelo WhatsApp (abre em nova aba)">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.93 9.93 0 0 0-8.6 14.9L2 22l5.23-1.37A9.96 9.96 0 1 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.26 8.26 0 1 1 6.95 3.84Zm4.53-6.18c-.25-.13-1.47-.73-1.7-.81-.22-.08-.39-.13-.55.12-.17.25-.64.81-.79.97-.15.17-.29.19-.54.07-.25-.13-1.05-.39-2-1.24-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08s.89 2.41 1.02 2.58c.12.16 1.75 2.67 4.24 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
        </svg>
      </a>
    </>
  )
}
