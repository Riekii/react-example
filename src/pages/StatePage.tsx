import { useEffect, useState } from 'react'
import { create } from 'zustand'
import { atom, useAtom } from 'jotai'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../app/store'
import { increment, incrementByAmount } from '../features/redux/counterSlice'
import { useAppState } from '../features/context/AppStateContext'
import { siblingMessage$ } from '../features/rxjs/bus'

interface BearState {
  bears: number
  addBear: () => void
}

const useBearStore = create<BearState>((set) => ({
  bears: 0,
  addBear: () => set((state) => ({ bears: state.bears + 1 })),
}))

const globalClicksAtom = atom(0)

function SiblingEmitter() {
  return (
    <button
      onClick={() =>
        siblingMessage$.next(`Mensaje emitido a las ${new Date().toLocaleTimeString()}`)
      }
    >
      Emitir mensaje (RxJS)
    </button>
  )
}

function SiblingListener() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    const subscription = siblingMessage$.subscribe((value) => setMessage(value))
    return () => subscription.unsubscribe()
  }, [])

  return <p>Hermano receptor: {message}</p>
}

export function StatePage() {
  const {
    state: { role, notes },
    dispatch: dispatchContext,
  } = useAppState()

  const dispatchRedux = useDispatch<AppDispatch>()
  const reduxCount = useSelector((state: RootState) => state.counter.value)

  const bears = useBearStore((state) => state.bears)
  const addBear = useBearStore((state) => state.addBear)

  const [globalClicks, setGlobalClicks] = useAtom(globalClicksAtom)

  const [batchCount, setBatchCount] = useState(0)

  const runWrongBatch = () => {
    setBatchCount(batchCount + 1)
    setBatchCount(batchCount + 1)
  }

  const runCorrectBatch = () => {
    setBatchCount((prev) => prev + 1)
    setBatchCount((prev) => prev + 1)
  }

  return (
    <section className="grid">
      <article className="card">
        <h2>Context + useReducer (single source of truth)</h2>
        <p>Rol en contexto: {role}</p>
        <button onClick={() => dispatchContext({ type: 'setRole', payload: 'guest' })}>
          Guest
        </button>
        <button onClick={() => dispatchContext({ type: 'setRole', payload: 'admin' })}>
          Admin
        </button>
        <button
          onClick={() =>
            dispatchContext({
              type: 'addNote',
              payload: `Nota ${notes.length + 1}`,
            })
          }
        >
          Action con payload
        </button>
        <p>Notas: {notes.join(', ') || 'sin notas'}</p>
      </article>

      <article className="card">
        <h2>Redux Toolkit</h2>
        <p>Útil en proyectos grandes con reglas complejas de estado compartido.</p>
        <p>Contador Redux: {reduxCount}</p>
        <button onClick={() => dispatchRedux(increment())}>+1</button>
        <button onClick={() => dispatchRedux(incrementByAmount(5))}>+5 (payload)</button>
      </article>

      <article className="card">
        <h2>Zustand</h2>
        <p>Manejo de estado ligero y fácil de entender.</p>
        <p>Bears: {bears}</p>
        <button onClick={addBear}>Agregar bear</button>
      </article>

      <article className="card">
        <h2>Jotai</h2>
        <p>Un átomo funciona como useState global.</p>
        <p>Clicks globales: {globalClicks}</p>
        <button onClick={() => setGlobalClicks((prev) => prev + 1)}>Click global</button>
      </article>

      <article className="card">
        <h2>Hermano a hermano</h2>
        <p>Con RxJS (BehaviorSubject) o con Context.</p>
        <SiblingEmitter />
        <SiblingListener />
      </article>

      <article className="card">
        <h2>Batching de estado</h2>
        <p>Valor actual: {batchCount}</p>
        <button onClick={runWrongBatch}>setState doble (incorrecto)</button>
        <button onClick={runCorrectBatch}>setState funcional (correcto)</button>
      </article>
    </section>
  )
}
