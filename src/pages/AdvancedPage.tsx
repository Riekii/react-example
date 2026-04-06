import { lazy, Suspense, useMemo, useState, type ReactElement, type ReactNode } from 'react'
import { FancyCard } from '../components/FancyCard'
import { ModalPortal } from '../components/ModalPortal'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { exhaustiveCheck, parseUnknownUser } from '../models/types'

const LazyChunk = lazy(() => import('./LazyChunk'))

function LabelAsJSX(): ReactElement {
  return <span>Esto retorna JSX.Element</span>
}

function LabelAsNode(): ReactNode {
  return 'ReactNode también puede ser string, number, fragment, null...'
}

function withBadge<P extends object>(Component: React.ComponentType<P>) {
  return function Wrapped(props: P) {
    return (
      <div className="hoc-wrap">
        <span className="badge">HOC</span>
        <Component {...props} />
      </div>
    )
  }
}

function BasicInfo() {
  return <p>La documentación moderna prefiere composition pattern sobre HOC.</p>
}

const BasicInfoWithBadge = withBadge(BasicInfo)

function CrashButton() {
  const [crash, setCrash] = useState(false)
  if (crash) {
    throw new Error('Error forzado para demostrar ErrorBoundary')
  }

  return <button onClick={() => setCrash(true)}>Forzar error</button>
}

type Mode = 'view' | 'edit'

function ModeLabel({ mode }: { mode: Mode }) {
  const text = useMemo(() => {
    switch (mode) {
      case 'view':
        return 'Modo lectura'
      case 'edit':
        return 'Modo edición'
      default:
        return exhaustiveCheck(mode)
    }
  }, [mode])

  return <p>{text}</p>
}

export function AdvancedPage() {
  const [openModal, setOpenModal] = useState(false)
  const [showLazy, setShowLazy] = useState(false)

  const parsedUser = parseUnknownUser({ id: 1, name: 'Ana', role: 'admin' })

  return (
    <section className="grid">
      <article className="card">
        <h2>ReactNode vs JSX.Element</h2>
        <p>{LabelAsJSX()}</p>
        <p>{LabelAsNode()}</p>
      </article>

      <article className="card">
        <h2>Portals</h2>
        <p>Renderiza UI fuera del árbol visual normal (ejemplo típico: modales).</p>
        <button onClick={() => setOpenModal(true)}>Abrir modal</button>
        <ModalPortal open={openModal} onClose={() => setOpenModal(false)}>
          <h3>Modal en Portal</h3>
          <p>Este contenido vive en document.body.</p>
          <button onClick={() => setOpenModal(false)}>Cerrar</button>
        </ModalPortal>
      </article>

      <article className="card">
        <h2>HOC y Composition</h2>
        <BasicInfoWithBadge />
      </article>

      <article className="card">
        <h2>Suspense + lazy</h2>
        <button onClick={() => setShowLazy(true)}>Cargar chunk lazy</button>
        {showLazy && (
          <Suspense fallback={<p>Cargando chunk...</p>}>
            <LazyChunk />
          </Suspense>
        )}
      </article>

      <article className="card">
        <h2>Error Boundary</h2>
        <ErrorBoundary>
          <CrashButton />
        </ErrorBoundary>
      </article>

      <FancyCard title="Styling con CSS Modules">
        <p>Componente aislado con estilos locales.</p>
      </FancyCard>

      <article className="card">
        <h2>TypeScript: unknown / never / any</h2>
        <p>
          unknown obliga a validar antes de usar. never ayuda en exhaustividad.
          any evita chequeo y debería minimizarse.
        </p>
        <p>Usuario parseado desde unknown: {parsedUser?.name ?? 'inválido'}</p>
        <ModeLabel mode="view" />
      </article>

      <article className="card">
        <h2>Modo estricto</h2>
        <p>
          StrictMode monta componentes dos veces en desarrollo para detectar
          efectos no idempotentes. En producción no hace doble montaje.
        </p>
      </article>
    </section>
  )
}
