import { useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { Section } from './ui/Section'
import { SectionHeading } from './ui/SectionHeading'
import { useI18n } from '@/i18n/useI18n'
import { profile } from '@/data/profile'

const instagram = 'https://www.instagram.com/alixfanadev/'
const whatsapp = 'https://wa.me/' + profile.phoneHref.slice(1)
const services = [
  {
    en: 'Business websites',
    fr: 'Sites vitrines',
    stack: 'WordPress · React',
    offer: {
      en: 'A mobile-friendly site with service pages, editable content and a clear path to an inquiry.',
      fr: 'Un site adapté au mobile avec vos prestations, du contenu modifiable et une prise de contact simple.',
    },
  },
  {
    en: 'Booking platforms',
    fr: 'Plateformes de réservation',
    stack: 'Laravel · MySQL',
    offer: {
      en: 'Trip listings, availability and booking requests, with a dashboard for your team.',
      fr: 'Catalogue de circuits, disponibilités et demandes de réservation, avec un tableau de bord pour votre équipe.',
    },
  },
  {
    en: 'UI design & redesign',
    fr: 'Design et refonte UI',
    stack: 'Figma · Tailwind CSS',
    offer: {
      en: 'A review of your current site, a clickable prototype and responsive screens ready for development.',
      fr: 'Analyse de votre site, prototype cliquable et écrans responsives prêts à intégrer.',
    },
  },
]

export function Projects() {
  const { locale, t } = useI18n()
  const fr = locale === 'fr'
  const modal = useRef<HTMLDialogElement>(null)
  const [duration, setDuration] = useState(0)
  const [people, setPeople] = useState('2')
  const [arrival, setArrival] = useState('')
  const projects = [
    {
      name: 'BafanaTours',
      image: 'bafana.webp',
      tech: 'Next.js · FastAPI · SQLAlchemy',
      repo: 'Bafanatours',
      body: fr
        ? 'Plateforme de voyages en petit groupe au Maroc. Une interface Next.js pour explorer les circuits et une API Python pour gérer les réservations.'
        : 'A small-group travel platform for Morocco. A Next.js interface helps travelers explore trips, with a Python API behind the booking flow.',
    },
    {
      name: 'Musti Targui Morocco Tours',
      image: 'musti.webp',
      tech: 'HTML · CSS · JavaScript',
      repo: 'mustitarguimoroccotours',
      live: 'https://www.mustitarguimoroccotours.com/',
      body: fr
        ? 'Un catalogue multilingue pour choisir une ville de départ, comparer les itinéraires et contacter un guide local.'
        : 'A multilingual tour catalog where visitors can choose a departure city, compare itineraries and contact a local guide.',
    },
    {
      name: 'Erg Chebbi',
      image: 'erg-chebbi.webp',
      tech: 'React · TypeScript · Prototype',
      body: fr
        ? 'Un prototype pour planifier une excursion à Merzouga. Choisissez la durée et la taille du groupe pour préparer votre demande.'
        : 'A trip planner prototype for Merzouga. Choose a duration and group size to build a sample inquiry.',
    },
    {
      name: 'ALIXFANA',
      image: 'grid.webp',
      tech: 'Instagram · ' + (fr ? 'Identité visuelle' : 'Visual identity'),
      body: fr
        ? 'Une série de neuf publications et cinq couvertures à la une qui présentent mon travail avec la même typographie et les couleurs du désert.'
        : 'Nine Instagram posts and five Highlight covers introduce my practice through a consistent type system and a palette drawn from the desert.',
    },
  ]
  const options = fr
    ? ['Coucher de soleil', 'Une nuit', 'Deux nuits']
    : ['Sunset', 'One night', 'Two nights']
  const stages = fr
    ? [
        'Départ de Merzouga et coucher de soleil',
        'Nuit au camp et petit déjeuner',
        'Visite de Khamlia et deuxième nuit',
      ]
    : [
        'Meet in Merzouga and watch the sunset',
        'Camp overnight and have breakfast',
        'Visit Khamlia and spend another night in the dunes',
      ]
  return (
    <Section id="projects">
      <SectionHeading
        id="projects-title"
        eyebrow={t.nav.projects}
        title={fr ? 'Projets sélectionnés' : 'Selected work'}
      />
      <div className="portfolio-grid">
        {projects.map((p) => (
          <article key={p.name}>
            <div className="work-photo" data-image={p.image}>
              <img loading="lazy" src={'/work/' + p.image} alt="" />
              {p.name === 'Erg Chebbi' && <em>Erg Chebbi</em>}
            </div>
            <small>{p.tech}</small>
            <h3>{p.name}</h3>
            <p>{p.body}</p>
            {p.repo ? (
              <div className="mt-auto flex flex-wrap gap-x-6">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    {fr ? 'Voir le site' : 'Visit website'} <ArrowUpRight />
                  </a>
                )}
                <a
                  href={profile.links.github + '/' + p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {fr ? 'Code sur GitHub' : 'GitHub source'} <ArrowUpRight />
                </a>
              </div>
            ) : p.image === 'grid.webp' ? (
              <a href={instagram} target="_blank" rel="noopener noreferrer">
                {fr ? 'Voir sur Instagram' : 'View on Instagram'}{' '}
                <ArrowUpRight />
              </a>
            ) : (
              <button onClick={() => modal.current?.showModal()}>
                {fr ? 'Essayer la démo' : 'Try live demo'} <ArrowUpRight />
              </button>
            )}
          </article>
        ))}
      </div>
      <dialog className="trip" ref={modal} aria-label="Erg Chebbi">
        <button
          className="float-right p-2"
          aria-label={fr ? 'Fermer' : 'Close'}
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h3>Erg Chebbi</h3>
        <label>
          {fr ? 'Durée' : 'Duration'}
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          >
            {options.map((v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          {fr ? 'Voyageurs' : 'Travelers'}
          <select value={people} onChange={(e) => setPeople(e.target.value)}>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
          </select>
        </label>
        <label>
          {fr ? 'Date souhaitée' : 'Preferred date'}
          <input
            type="date"
            min={new Date().toLocaleDateString('sv-SE', {
              timeZone: 'Africa/Casablanca',
            })}
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
          />
        </label>
        <ol className="my-5 list-decimal pl-5">
          {stages.slice(0, duration + 1).map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ol>
        <p aria-live="polite" className="rounded-xl bg-white/10 p-4">
          {fr
            ? 'Bonjour, quels sont vos tarifs et disponibilités pour cette excursion ?'
            : 'Hello, could you confirm pricing and availability for this trip?'}
          <br />
          {options[duration]} · {people}{' '}
          {fr ? 'pers.' : people === '1' ? 'guest' : 'guests'}
          {arrival && ' · ' + arrival}
        </p>
        <small>
          {fr
            ? 'Simulation uniquement. Aucune réservation.'
            : 'Demo only. No booking is made.'}
        </small>
      </dialog>
    </Section>
  )
}

export function Services({ onChoose }: { onChoose: (index: number) => void }) {
  const { locale } = useI18n()
  const fr = locale === 'fr'
  return (
    <Section id="services">
      <SectionHeading
        id="services-title"
        eyebrow="Services"
        title={fr ? 'Comment je peux vous aider' : 'What I can build for you'}
      />
      <div className="offers">
        {services.map((s, i) => (
          <article key={s.en}>
            <small>
              0{i + 1} / {s.stack}
            </small>
            <h3>{s[locale]}</h3>
            <p>{s.offer[locale]}</p>
            <a href="#brief" onClick={() => onChoose(i)}>
              {fr ? 'Parler du projet' : 'Discuss this service'} ↓
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Brief({
  service,
  setService,
}: {
  service: number
  setService: (index: number) => void
}) {
  const { locale } = useI18n()
  const fr = locale === 'fr'
  const [message, setMessage] = useState('')
  const [name, setName] = useState('')
  const [ready, setReady] = useState(false)
  const subject = services[service][locale]
  const body =
    (fr ? 'Bonjour Abdelali, je suis ' : 'Hello Abdelali, I’m ') +
    name.trim() +
    '.\n' +
    subject +
    '\n' +
    message.trim()
  return (
    <div id="brief">
      <h3>{fr ? 'Présentez votre projet' : 'Tell me about your project'}</h3>
      <form
        onChange={() => setReady(false)}
        onSubmit={(e) => {
          e.preventDefault()
          setReady(true)
        }}
      >
        <label>
          {fr ? 'Votre nom' : 'Your name'}
          <input
            required
            pattern=".*\S.*"
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Service
          <select
            value={service}
            onChange={(e) => setService(Number(e.target.value))}
          >
            {services.map((s, i) => (
              <option key={s.en} value={i}>
                {s[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-full">
          {fr ? 'Objectif, budget et délai' : 'Goal, budget and timeline'}
          <textarea
            required
            maxLength={700}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button
          className="justify-self-start rounded-full bg-sand-300 px-5 py-3 font-semibold text-ink-950"
          disabled={!message.trim()}
        >
          {fr ? 'Préparer le message' : 'Prepare message'} →
        </button>
      </form>
      {ready && (
        <div role="status" className="mt-5">
          <p className="whitespace-pre-wrap wrap-anywhere">{body}</p>
          <p>
            {fr
              ? 'Choisissez une application pour terminer l’envoi.'
              : 'Choose an app to finish sending.'}
          </p>
          <div className="flex flex-wrap gap-5 text-sand-300">
            <a
              href={
                'mailto:' +
                profile.email +
                '?subject=' +
                encodeURIComponent(subject) +
                '&body=' +
                encodeURIComponent(body)
              }
            >
              Email ↗
            </a>
            <a
              href={whatsapp + '?text=' + encodeURIComponent(body)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-6 text-sand-300">
        <a href={instagram} target="_blank" rel="noreferrer">
          Instagram ↗
        </a>
        <a href={whatsapp} target="_blank" rel="noreferrer">
          WhatsApp ↗
        </a>
      </div>
    </div>
  )
}
