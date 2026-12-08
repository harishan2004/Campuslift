import { Icon } from '../shared'

// Decorative stand-in for a photo. Real uploads are not part of the frontend demo.
export default function PostMedia({ theme = 'ocean', icon = 'image', caption, height = 200 }) {
  return (
    <figure className={`cl-media cl-media--${theme}`} style={{ height }}>
      <Icon name={icon} size={44} strokeWidth={1.4} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
