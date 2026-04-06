import type { ReactNode } from 'react'
import styles from './FancyCard.module.css'

interface FancyCardProps {
  title: string
  children: ReactNode
}

export function FancyCard({ title, children }: FancyCardProps) {
  return (
    <article className={styles.fancy}>
      <h4>{title}</h4>
      {children}
    </article>
  )
}
