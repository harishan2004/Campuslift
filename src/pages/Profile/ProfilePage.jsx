import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Avatar, Badge, Button, Card, CardHeader, DemoBadge, EmptyState, Field, Icon, Modal, ProgressBar, Tag, VerifiedMark } from '../../components/shared'
import PostCard from '../../components/feed/PostCard'
import ConnectButton from '../../components/profile/ConnectButton'
import PersonRow from '../../components/profile/PersonRow'
import { getDisplayName } from '../../components/navigation/navItems'
import useDemo from '../../state/useDemo'
import {
  PERSONA,
  POSTS,
  PROFILE_ACHIEVEMENTS,
  PROFILE_EDUCATION,
  PROFILE_PROJECTS,
  STUDENTS,
  getStudent,
  profileChecklist,
  profileCompletion,
} from '../../data/demoData'
import '../Social/Social.css'

const MAX_SKILLS = 12

function Header({ name, headline, lines, actions, badges }) {
  return (
    <Card flush as="header" className="cl-prof">
      <div className="cl-prof__cover" aria-hidden="true" />
      <div className="cl-prof__body">
        <Avatar name={name} size={104} className="cl-prof__avatar" />
        <div className="cl-prof__main">
          <h1 className="cl-prof__name">{name}</h1>
          <p className="cl-prof__headline">{headline}</p>
          <p className="cl-prof__meta">{lines}</p>
          <div className="cl-prof__badges">{badges}</div>
        </div>
        <div className="cl-prof__actions">{actions}</div>
      </div>
    </Card>
  )
}

function SkillList({ skills, onRemove }) {
  if (skills.length === 0) return <p className="cl-muted">No skills listed yet.</p>
  return (
    <ul className="cl-skilllist">
      {skills.map((skill) => (
        <li key={skill}>
          <Tag>{skill}</Tag>
          {onRemove && (
            <button type="button" className="cl-skilllist__x" aria-label={`Remove skill ${skill}`} onClick={() => onRemove(skill)}>
              <Icon name="x" size={14} />
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}

function ProjectList({ projects }) {
  return (
    <ul className="cl-itemlist">
      {projects.map((project) => (
        <li key={project.id} className="cl-item">
          <span className="cl-item__icon cl-media--ocean" aria-hidden="true"><Icon name="code" size={20} /></span>
          <div className="cl-item__body">
            <strong>{project.title}</strong>
            <p>{project.summary}</p>
            <div className="cl-item__tags">
              <Badge tone="blue">{project.status}</Badge>
              {project.stack.map((item) => <Tag key={item}>{item}</Tag>)}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

function EditProfileModal({ open, onClose }) {
  const { profile, updateProfile, notify } = useDemo()
  const [headline, setHeadline] = useState(profile.headline)
  const [location, setLocation] = useState(profile.location)
  const [about, setAbout] = useState(profile.about)

  function save(event) {
    event.preventDefault()
    updateProfile({ headline: headline.trim(), location: location.trim(), about: about.trim() })
    notify('Profile updated (demo, resets on refresh)')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Edit profile" width={560}>
      <form className="cl-composer__form" onSubmit={save}>
        <Field label="Headline" value={headline} maxLength={120} onChange={(e) => setHeadline(e.target.value)} />
        <Field label="Location" value={location} maxLength={60} onChange={(e) => setLocation(e.target.value)} />
        <Field label="About" as="textarea" rows={5} maxLength={600} value={about} onChange={(e) => setAbout(e.target.value)}
          hint={`${about.length}/600 characters`} />
        <p className="cl-composer__demo">Demo only: changes are kept until you refresh the page.</p>
        <div className="cl-modal-actions">
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </Modal>
  )
}

function OwnProfile({ user }) {
  const { profile, updateProfile, notify, allPosts, connectionTotal } = useDemo()
  const [editing, setEditing] = useState(false)
  const [skill, setSkill] = useState('')
  const name = getDisplayName(user) || PERSONA.name
  const myPosts = allPosts.filter((post) => post.authorId === 'me')
  const checklist = profileChecklist(profile)
  const todo = checklist.filter((item) => !item.done)

  function addSkill(event) {
    event.preventDefault()
    const value = skill.trim()
    if (!value) return
    if (profile.skills.some((item) => item.toLowerCase() === value.toLowerCase())) {
      notify(`${value} is already on your profile`)
    } else if (profile.skills.length >= MAX_SKILLS) {
      notify(`You can list up to ${MAX_SKILLS} skills`)
    } else {
      updateProfile({ skills: [...profile.skills, value] })
      notify(`Added ${value} (demo)`)
    }
    setSkill('')
  }

  return (
    <div className="cl-page">
      <Header
        name={name}
        headline={profile.headline}
        lines={<>{PERSONA.course} · {PERSONA.university} · {PERSONA.year}<br />{profile.location} · <Link to="/network">{connectionTotal} connections</Link></>}
        badges={<DemoBadge>Demo profile</DemoBadge>}
        actions={
          <>
            <Button icon="edit" onClick={() => setEditing(true)}>Edit profile</Button>
            <Button variant="secondary" icon="share" onClick={() => notify('Profile link copied (demo)')}>Share profile</Button>
          </>
        }
      />

      <div className="cl-split">
        <div className="cl-stack">
          <Card aria-labelledby="about-h">
            <CardHeader title="About" as="h2" action={<Button size="sm" variant="ghost" icon="edit" onClick={() => setEditing(true)}>Edit</Button>} />
            <p className="cl-prose" id="about-h">{profile.about || 'Tell people about yourself.'}</p>
          </Card>

          <Card>
            <CardHeader title="Skills" as="h2" />
            <SkillList skills={profile.skills} onRemove={(item) => updateProfile({ skills: profile.skills.filter((s) => s !== item) })} />
            <form className="cl-inline-form" onSubmit={addSkill}>
              <Field label="Add a skill" value={skill} maxLength={30} onChange={(e) => setSkill(e.target.value)} placeholder="e.g. Machine Learning" />
              <Button type="submit" variant="secondary" icon="plus">Add</Button>
            </form>
          </Card>

          <Card>
            <CardHeader title="Projects" as="h2" />
            <ProjectList projects={PROFILE_PROJECTS} />
          </Card>

          <Card>
            <CardHeader title="Achievements" as="h2" />
            <ul className="cl-itemlist">
              {PROFILE_ACHIEVEMENTS.map((item) => (
                <li key={item.id} className="cl-item">
                  <span className="cl-item__icon cl-media--forest" aria-hidden="true"><Icon name="trophy" size={20} /></span>
                  <div className="cl-item__body">
                    <strong>{item.title}</strong>
                    <p>{item.when}</p>
                    <div className="cl-item__tags"><Badge tone="green">{item.badge}</Badge></div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardHeader title="Education" as="h2" />
            <ul className="cl-itemlist">
              {PROFILE_EDUCATION.map((item) => (
                <li key={item.id} className="cl-item">
                  <span className="cl-item__icon cl-media--violet" aria-hidden="true"><Icon name={item.icon} size={20} /></span>
                  <div className="cl-item__body"><strong>{item.place}</strong><p>{item.detail}</p></div>
                </li>
              ))}
            </ul>
          </Card>

          <section aria-labelledby="activity-h" className="cl-stack">
            <h2 id="activity-h" className="cl-section-title">Activity</h2>
            {myPosts.length === 0 ? (
              <EmptyState icon="edit" title="No activity yet" text="Posts you share from Home will appear here."
                action={<Button to="/" variant="secondary" size="sm">Share something</Button>} />
            ) : (
              myPosts.map((post) => <PostCard key={post.id} post={post} />)
            )}
          </section>
        </div>

        <aside className="cl-split__side" aria-label="Profile tips">
          <Card>
            <CardHeader title="Profile strength" as="h2" />
            <ProgressBar label="Profile strength" value={profileCompletion(profile)} />
            <ul className="cl-checklist">
              {checklist.map((item) => (
                <li key={item.id} className={item.done ? 'is-done' : ''}>
                  <Icon name={item.done ? 'check' : 'plus'} size={16} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            {todo.length === 0 && <p className="cl-muted">All set. Great profile!</p>}
          </Card>
          <Card>
            <CardHeader title="People also viewed" as="h2" />
            <div className="cl-peoplelist">
              {STUDENTS.slice(2, 5).map((s) => <PersonRow key={s.id} id={s.id} />)}
            </div>
          </Card>
        </aside>
      </div>

      {editing && <EditProfileModal open onClose={() => setEditing(false)} />}
    </div>
  )
}

function StudentProfile({ student }) {
  const { notify, connections, startChat } = useDemo()
  const navigate = useNavigate()
  const posts = POSTS.filter((post) => post.authorId === student.id)
  const projects = posts.filter((post) => post.project).map((post) => ({ id: post.id, ...post.project }))
  const others = STUDENTS.filter((s) => s.id !== student.id && s.university === student.university).slice(0, 3)

  return (
    <div className="cl-page">
      <Header
        name={student.name}
        headline={student.headline}
        lines={<>{student.course} · {student.university} · {student.year}</>}
        badges={<>{student.verified && <Badge tone="blue"><VerifiedMark size={13} /> Verified (demo)</Badge>}<DemoBadge>Sample student</DemoBadge></>}
        actions={
          <>
            <ConnectButton id={student.id} name={student.name} />
            <Button variant="secondary" icon="message" onClick={() => {
              if (connections[student.id] !== 'connected') return notify('Connect first to send a message (demo)')
              startChat(student.id)
              navigate(`/messages?c=${student.id}`)
            }}>Message</Button>
          </>
        }
      />
      <div className="cl-split">
        <div className="cl-stack">
          <Card>
            <CardHeader title="About" as="h2" />
            <p className="cl-prose">{student.headline}. Studying {student.course} at {student.university}. This is a fictional student used to demonstrate CampusLift.</p>
          </Card>
          <Card>
            <CardHeader title="Skills" as="h2" />
            <SkillList skills={student.skills} />
          </Card>
          {projects.length > 0 && (
            <Card>
              <CardHeader title="Projects" as="h2" />
              <ProjectList projects={projects} />
            </Card>
          )}
          <section aria-labelledby="activity-h" className="cl-stack">
            <h2 id="activity-h" className="cl-section-title">Activity</h2>
            {posts.length === 0
              ? <EmptyState icon="edit" title="No recent activity" text={`${student.name.split(' ')[0]} has not posted lately.`} />
              : posts.map((post) => <PostCard key={post.id} post={post} />)}
          </section>
        </div>
        <aside className="cl-split__side" aria-label="Related people">
          <Card>
            <CardHeader title={`More from ${student.university.split(' ')[0]}`} as="h2" />
            <div className="cl-peoplelist">
              {others.length === 0 ? <p className="cl-muted">No one else to show yet.</p> : others.map((s) => <PersonRow key={s.id} id={s.id} />)}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default function ProfilePage({ user }) {
  const { studentId } = useParams()
  const student = studentId && studentId !== 'me' ? getStudent(studentId) : null

  if (studentId && studentId !== 'me' && !student) {
    return (
      <div className="cl-page">
        <EmptyState icon="user" title="Profile not found" text="That student does not exist in the demo."
          action={<Button to="/network" variant="secondary" size="sm">Go to My Network</Button>} />
      </div>
    )
  }

  return student ? <StudentProfile key={student.id} student={student} /> : <OwnProfile user={user} />
}
