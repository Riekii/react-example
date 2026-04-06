import { createPortal } from 'react-dom'
import type { PropsWithChildren } from 'react'

interface ModalPortalProps extends PropsWithChildren {
  open: boolean
  onClose: () => void
}

export function ModalPortal({ open, onClose, children }: ModalPortalProps) {
  if (!open) {
    return null
  }

  return createPortal(
    <div className="portal-overlay" onClick={onClose}>
      <div className="portal-content" onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  )
}
