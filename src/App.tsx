import { Reveal } from './components/reveal'
import { Section } from './components/section'
import { portfolio } from './data/resume'

function App() {
  return (
    <main className="page-shell">
      <section className="hero shell" id="top">
        <Reveal className="hero-copy">
          <p className="hero-kicker">Portfolio / {portfolio.location}</p>
          <h1>{portfolio.name}</h1>
          <p className="hero-role">{portfolio.role}</p>
          <p className="hero-tagline">{portfolio.tagline}</p>
          <p className="hero-blurb">{portfolio.heroBlurb}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={`mailto:${portfolio.email}`}>
              Email Naveen
            </a>
            <a
              className="button button-secondary"
              href={portfolio.resumeDownload}
              download="Naveen-Kumar-Resume.pdf"
            >
              Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-panel" delay={120}>
          <p className="hero-panel-label">Current profile</p>
          <ul className="hero-panel-list">
            <li>Flutter, Angular, Native Android, AI/ML</li>
            <li>Delivery ownership from architecture to store release</li>
            <li>Testing, CI/CD, and automation as first-class concerns</li>
          </ul>
          <p className="hero-availability">{portfolio.availability}</p>
        </Reveal>
      </section>

      <Section
        id="snapshot"
        eyebrow="Snapshot"
        title="Senior engineering range with shipping discipline"
        intro="The selected resume shows a profile that spans product delivery, platform thinking, release automation, and mentoring."
      >
        <div className="metrics-grid">
          {portfolio.metrics.map((metric, index) => (
            <Reveal
              key={metric.label}
              className="metric-card"
              delay={100 + index * 60}
            >
              <p className="metric-label">{metric.label}</p>
              <h3>{metric.value}</h3>
              <p>{metric.note}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="about"
        eyebrow="About"
        title="Built for teams that need both implementation depth and delivery momentum"
      >
        <div className="about-grid">
          {portfolio.about.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={140 + index * 80}>
              <p className="body-copy">{paragraph}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="experience"
        eyebrow="Experience"
        title="From native Android foundations to staff-level platform ownership"
        intro="The experience narrative is intentionally written around impact and responsibility, not just title progression."
      >
        <div className="timeline">
          {portfolio.experiences.map((experience, index) => (
            <Reveal
              key={`${experience.company}-${experience.period}`}
              className="timeline-entry"
              delay={120 + index * 70}
            >
              <div className="timeline-meta">
                <p className="timeline-period">{experience.period}</p>
                <p className="timeline-location">{experience.location}</p>
              </div>
              <div className="timeline-card">
                <h3>
                  {experience.role}
                  <span>{experience.company}</span>
                </h3>
                {experience.client ? (
                  <p className="timeline-client">{`${experience.company} (client: ${experience.client})`}</p>
                ) : null}
                <p className="timeline-stack">{experience.stack.join(' / ')}</p>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="expertise"
        eyebrow="Expertise"
        title="A toolkit shaped by mobile products, frontend systems, and release engineering"
      >
        <div className="expertise-grid">
          {portfolio.expertise.map((group, index) => (
            <Reveal
              key={group.title}
              className="expertise-card"
              delay={130 + index * 60}
            >
              <h3>{group.title}</h3>
              <div className="chip-row">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="wins"
        eyebrow="Selected Wins"
        title="Signals that stand out beyond a standard resume"
      >
        <div className="wins-grid">
          {portfolio.wins.map((win, index) => (
            <Reveal key={win.title} className="win-card" delay={150 + index * 60}>
              <h3>{win.title}</h3>
              <p>{win.detail}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="writing"
        eyebrow="Writing"
        title="An engineering profile with a publication trail"
      >
        <div className="writing-list">
          {portfolio.writing.map((entry, index) => (
            <Reveal
              key={entry.title}
              className="writing-card"
              delay={170 + index * 60}
            >
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              <a href={entry.href} target="_blank" rel="noreferrer">
                Open Medium profile
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Ready for high-ownership product and platform work"
        intro="The portfolio stays anchored to the selected resume source, but the final call to action is simple: start a direct conversation."
      >
        <Reveal className="contact-panel" delay={180}>
          <div>
            <h3>Reach out</h3>
            <p className="body-copy">
              If the role needs strong delivery ownership across mobile,
              frontend, testing, and AI-assisted workflows, this is a good fit.
            </p>
          </div>
          <div className="contact-links">
            {portfolio.contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>
        </Reveal>
      </Section>
    </main>
  )
}

export default App
