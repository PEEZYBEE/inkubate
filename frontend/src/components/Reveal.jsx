import { useInView } from 'react-intersection-observer'

function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? 'reveal-visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}s`,
        '--reveal-y': `${y}px`,
      }}
    >
      {children}
    </div>
  )
}

export default Reveal
