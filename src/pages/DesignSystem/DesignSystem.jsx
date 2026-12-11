import { useState } from 'react'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  Chip,
  ChipRow,
  DemoBadge,
  DemoNote,
  Dropdown,
  EmptyState,
  Field,
  Icon,
  ICON_NAMES,
  IconButton,
  MenuDivider,
  MenuItem,
  Modal,
  ProgressBar,
  SectionHeader,
  Skeleton,
  CardSkeleton,
  StatTile,
  Stepper,
  SearchInput,
  TabPanel,
  Tabs,
  Tag,
  VerifiedMark,
  useToast,
} from '../../components/shared'
import { formatCurrency, formatDate, formatDeadline } from '../../lib/format'
import './DesignSystem.css'

const COLORS = [
  ['Midnight Navy', '--cl-navy', '#101B35'],
  ['Electric Blue', '--cl-blue', '#4169E1'],
  ['Sky Blue', '--cl-sky', '#63B3ED'],
  ['Accent Green', '--cl-green', '#18A779'],
  ['Soft Background', '--cl-bg', '#F5F7FB'],
  ['White', '--cl-surface', '#FFFFFF'],
  ['Primary Text', '--cl-text', '#172033'],
  ['Secondary Text', '--cl-text-muted', '#697386'],
]

const SAMPLE_NAMES = ['Aarav Sharma', 'Priya Nair', 'Daniel Thomas', 'Meera Krishnan', 'Rohan Patel', 'Sarah Williams']

function Section({ title, note, children }) {
  return (
    <section className="ds-section">
      <h2>{title}</h2>
      {note && <p className="ds-note">{note}</p>}
      {children}
    </section>
  )
}

export default function DesignSystem() {
  const [tab, setTab] = useState('foryou')
  const [filters, setFilters] = useState(['Projects'])
  const [modalOpen, setModalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const { toast, showToast } = useToast()

  function toggleFilter(name) {
    setFilters((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    )
  }

  return (
    <div className="ds">
      <header className="ds-hero">
        <p className="ds-eyebrow">CampusLift design system · Phase 2 preview</p>
        <h1>Connect. Grow. Discover. Move.</h1>
        <p>
          Every shared building block used by the new CampusLift screens. This page is an internal
          preview and is not linked from the app navigation.
        </p>
      </header>

      <Section title="Colour">
        <div className="ds-swatches">
          {COLORS.map(([name, token, hex]) => (
            <div key={token} className="ds-swatch">
              <span className="ds-swatch__chip" style={{ background: `var(${token})` }} />
              <strong>{name}</strong>
              <code>{hex}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography" note="Inter. 12px is the smallest size used anywhere.">
        <div className="ds-type">
          <p style={{ fontSize: 'var(--cl-text-3xl)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Display 36 / Build your campus network
          </p>
          <p style={{ fontSize: 'var(--cl-text-2xl)', fontWeight: 700 }}>Heading 28 / Student feed</p>
          <p style={{ fontSize: 'var(--cl-text-xl)', fontWeight: 700 }}>Title 22 / Trending communities</p>
          <p style={{ fontSize: 'var(--cl-text-md)' }}>
            Body 16 / Share your projects, find mentors and discover opportunities near your campus.
          </p>
          <p style={{ fontSize: 'var(--cl-text-sm)', color: 'var(--cl-text-muted)' }}>
            Small 14 / Secondary information and descriptions.
          </p>
          <p style={{ fontSize: 'var(--cl-text-xs)', color: 'var(--cl-text-muted)' }}>
            Caption 12 / Timestamps and metadata.
          </p>
        </div>
      </Section>

      <Section title="Journey, stats and loading" note="New in 2.0: the Discover to Grow path, metric tiles, section headers and skeletons.">
        <div style={{ display: 'grid', gap: 'var(--cl-space-6)' }}>
          <Stepper
            label="Example journey"
            current={2}
            steps={[
              { label: 'Discover a mission', hint: 'Done' },
              { label: 'Find teammates', hint: 'Done' },
              { label: 'Build a project', hint: 'In progress' },
              { label: 'Showcase progress' },
              { label: 'Discover opportunities' },
            ]}
          />
          <div className="ds-row">
            <StatTile icon="target" value="3" label="Missions joined (demo)" />
            <StatTile icon="users" value="5" label="Teammates found (demo)" tone="green" />
            <StatTile icon="award" value="2" label="Milestones (demo)" tone="sky" />
          </div>
          <SectionHeader title="Recommended missions" subtitle="Sample content" actionLabel="See all" to="/design" />
          <div className="ds-row">
            <CardSkeleton />
            <div style={{ display: 'grid', gap: 8, width: 220 }}>
              <Skeleton height={36} radius="50%" width={36} />
              <Skeleton />
              <Skeleton width="60%" />
            </div>
          </div>
          <p style={{ margin: 0, fontSize: 'var(--cl-text-sm)', color: 'var(--cl-text-muted)' }}>
            Locale-neutral formatting: {formatCurrency(1500, 'EUR')} · {formatDate('2027-03-14')} ·{' '}
            {formatDeadline('2027-03-19', { now: new Date('2027-03-14') })}
          </p>
        </div>
      </Section>

      <Section title="Icons" note={`${ICON_NAMES.length} icons, all drawn on a 24px grid.`}>
        <div className="ds-icons">
          {ICON_NAMES.map((name) => (
            <div key={name} className="ds-icon-cell">
              <Icon name={name} size={22} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons">
        <div className="ds-row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="dark">Dark</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="success" icon="check">Joined</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="ds-row">
          <Button size="sm" icon="plus">Connect</Button>
          <Button icon="send">Post</Button>
          <Button size="lg" iconRight="arrowRight">Explore opportunities</Button>
        </div>
        <div className="ds-row">
          <IconButton icon="bell" label="Notifications" badge={3} />
          <IconButton
            icon="heart"
            label={liked ? 'Unlike post' : 'Like post'}
            pressed={liked}
            onClick={() => setLiked((value) => !value)}
          />
          <IconButton
            icon="bookmark"
            label={saved ? 'Unsave post' : 'Save post'}
            pressed={saved}
            onClick={() => setSaved((value) => !value)}
          />
          <IconButton icon="more" label="More options" />
        </div>
      </Section>

      <Section title="Avatars" note="Initials only. No photos of real people are used.">
        <div className="ds-row">
          {SAMPLE_NAMES.map((name, index) => (
            <Avatar key={name} name={name} size={index === 0 ? 64 : 44} online={index % 2 === 0} />
          ))}
          <Avatar name="CampusLift Robotics Club" size={52} square />
        </div>
      </Section>

      <Section title="Badges, tags and filter chips">
        <div className="ds-row">
          <Badge>Neutral</Badge>
          <Badge tone="blue">Internship</Badge>
          <Badge tone="green" icon="check">Saved</Badge>
          <Badge tone="sky">Hackathon</Badge>
          <DemoBadge />
          <Tag>React</Tag>
          <Tag>Figma</Tag>
          <span className="ds-inline">
            Aarav Sharma <VerifiedMark />
          </span>
        </div>
        <ChipRow label="Example filters">
          {['Projects', 'Achievements', 'My Campus', 'Events'].map((name) => (
            <Chip key={name} pressed={filters.includes(name)} onClick={() => toggleFilter(name)}>
              {name}
            </Chip>
          ))}
        </ChipRow>
      </Section>

      <Section title="Form controls">
        <div className="ds-grid-2">
          <Field label="Full name" placeholder="Enter your full name" />
          <Field as="select" label="Study level" defaultValue="">
            <option value="" disabled>Select your study level</option>
            <option>Undergraduate</option>
            <option>Postgraduate</option>
          </Field>
          <Field
            as="textarea"
            label="Share something with your campus community"
            hint="Demo only: posts are not saved."
            placeholder="What are you working on?"
          />
          <div>
            <SearchInput label="Search students" placeholder="Search students, skills, roles..." value={query} onChange={setQuery} />
            <p className="ds-note">You typed: {query || '(nothing yet)'}</p>
          </div>
        </div>
      </Section>

      <Section title="Tabs" note="Use the left and right arrow keys to move between tabs.">
        <Card flush>
          <Tabs
            id="ds-tabs"
            label="Feed filter"
            value={tab}
            onChange={setTab}
            tabs={[
              { id: 'foryou', label: 'For You' },
              { id: 'network', label: 'My Network', count: 12 },
              { id: 'campus', label: 'My Campus' },
              { id: 'projects', label: 'Projects' },
            ]}
          />
          <div style={{ padding: 'var(--cl-space-5)' }}>
            <TabPanel tabsId="ds-tabs" id="foryou" value={tab}>Posts picked for you.</TabPanel>
            <TabPanel tabsId="ds-tabs" id="network" value={tab}>Posts from your connections.</TabPanel>
            <TabPanel tabsId="ds-tabs" id="campus" value={tab}>Posts from your university.</TabPanel>
            <TabPanel tabsId="ds-tabs" id="projects" value={tab}>Student project showcases.</TabPanel>
          </div>
        </Card>
      </Section>

      <Section title="Dropdown, modal and toast">
        <div className="ds-row">
          <Dropdown
            label="Profile menu"
            trigger={(props) => (
              <Button variant="secondary" iconRight="chevron-down" {...props}>
                Profile menu
              </Button>
            )}
          >
            <MenuItem icon="user" to="/profile">View profile</MenuItem>
            <MenuItem icon="settings" onClick={() => showToast('Settings opened (demo)')}>Settings</MenuItem>
            <MenuDivider />
            <MenuItem icon="logout" danger onClick={() => showToast('Signed out (demo)')}>Sign out</MenuItem>
          </Dropdown>

          <Button variant="dark" onClick={() => setModalOpen(true)}>Open modal</Button>
          <Button variant="ghost" onClick={() => showToast('Connection request sent (demo)')}>Show toast</Button>
        </div>
      </Section>

      <Section title="Cards, progress and empty states">
        <div className="ds-grid-2">
          <Card interactive>
            <CardHeader title="Learning progress" action={<Badge tone="green">On track</Badge>} />
            <ProgressBar label="React fundamentals" value={72} />
            <div style={{ height: 14 }} />
            <ProgressBar label="Data analysis" value={35} tone="green" />
          </Card>
          <EmptyState
            icon="users"
            title="No connections yet"
            text="Search for students from your campus and send your first demo request."
            action={<Button size="sm" icon="plus">Find students</Button>}
          />
        </div>
        <DemoNote>
          All names, posts and listings in CampusLift's new screens are fictional sample content for
          demonstration. Nothing here is saved, and no one is contacted.
        </DemoNote>
      </Section>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Share a project"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                setModalOpen(false)
                showToast('Project shared (demo)')
              }}
            >
              Share
            </Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 'var(--cl-space-4)' }}>
          <Field label="Project title" placeholder="Smart campus bus tracker" />
          <Field as="textarea" label="Description" placeholder="What did you build and what did you learn?" />
        </div>
      </Modal>

      {toast}
    </div>
  )
}
