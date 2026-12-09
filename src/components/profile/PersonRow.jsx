import { Link } from 'react-router-dom'
import { Avatar, VerifiedMark } from '../shared'
import ConnectButton from './ConnectButton'
import { getStudent } from '../../data/demoData'

// Compact "person" entry: avatar, name, headline and a connect button.
export default function PersonRow({ id }) {
  const student = getStudent(id)

  return (
    <div className="cl-person">
      <Avatar name={student.name} size={44} />
      <div className="cl-person__body">
        <Link to={`/profile/${id}`} className="cl-person__name">
          {student.name}
          {student.verified && <VerifiedMark size={14} />}
        </Link>
        <span className="cl-person__headline">{student.headline}</span>
        <ConnectButton id={id} name={student.name} />
      </div>
    </div>
  )
}
