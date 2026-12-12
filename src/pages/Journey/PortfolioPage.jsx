import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, DemoNote } from '../../components/shared'
import { PERSONA, PROFILE_ACHIEVEMENTS, PROFILE_EDUCATION, PROFILE_PROJECTS } from '../../data/demoData'
import useDemo from '../../state/useDemo'
import './Journey.css'

export default function PortfolioPage() {
  const { profile } = useDemo()
  return (
    <div className="cl-mod">
      <DemoNote>
        This is a private preview of how your public portfolio could look. Public sharing is not available yet, and sample details are
        used. Achievements are self-reported and not verified.
      </DemoNote>
      <div className="cl-journey__bar">
        <Button to="/journey" variant="ghost" size="sm">Back to My Journey</Button>
        <Button variant="secondary" size="sm" onClick={() => window.print()}>Print or save as PDF</Button>
      </div>
      <article className="cl-portfolio" aria-label="Portfolio preview">
        <header className="cl-portfolio__head">
          <Avatar name={PERSONA.name} size={72} />
          <div>
            <h1>{PERSONA.name}</h1>
            <p>{profile.headline}</p>
            <p className="cl-cc__muted">{PERSONA.course} · {PERSONA.university} · {profile.location}</p>
          </div>
        </header>
        <section><h2>About</h2><p>{profile.about}</p></section>
        <section><h2>Skills</h2><ul className="cl-listing__tags">{profile.skills.map((s) => <li key={s}>{s}</li>)}</ul></section>
        <section>
          <h2>Projects</h2>
          <ul className="cl-journey__cards">
            {PROFILE_PROJECTS.map((p) => (
              <li key={p.id} className="cl-journey__card"><Badge tone="green">{p.status}</Badge><h3>{p.title}</h3><p>{p.summary}</p>
                <ul className="cl-listing__tags">{p.stack.map((k) => <li key={k}>{k}</li>)}</ul></li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Achievements <Badge tone="neutral">Self-reported</Badge></h2>
          <ul className="cl-journey__list">{PROFILE_ACHIEVEMENTS.map((a) => <li key={a.id}><strong>{a.title}</strong><span>{a.when}</span></li>)}</ul>
        </section>
        <section>
          <h2>Education</h2>
          <ul className="cl-journey__list">{PROFILE_EDUCATION.map((e) => <li key={e.id}><strong>{e.place}</strong><span>{e.detail}</span></li>)}</ul>
        </section>
      </article>
      <p><Link to="/profile">Edit profile details</Link></p>
    </div>
  )
}
