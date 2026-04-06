import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useCounter } from '../hooks/useCounter'

const ChildButton = memo(function ChildButton({
  onClick,
}: {
  onClick: () => void
}) {
  return <button onClick={onClick}>Child memoizado</button>
})

function expensiveCalculation(size: number) {
  let result = 0
  for (let i = 0; i < size * 60000; i += 1) {
    result += i % 7
  }
  return result
}

function Probe({ value }: { value: number }) {
  const [logs, setLogs] = useState<string[]>([])

  useEffect(() => {
    setLogs((prev) => [...prev, 'Montaje o cambio de prop detectado'])
  }, [value])

  return <p>Detección de cambios: {logs.length} eventos</p>
}

export function HooksPage() {
  const [base, setBase] = useState(1)
  const [clicks, setClicks] = useState(0)
  const [name, setName] = useState('React')

  const memoValue = useMemo(() => expensiveCalculation(base), [base])

  const memoFn = useCallback(() => {
    setClicks((prev) => prev + 1)
  }, [])

  const inputRef = useRef<HTMLInputElement | null>(null)
  const hiddenCounter = useRef(0)

  const { value, inc, reset } = useCounter(3)

  useEffect(() => {
    document.title = `Hola ${name}`
  }, [name])

  return (
    <section className="grid">
      <article className="card">
        <h2>useState + useEffect</h2>
        <p>useState: variables que sí renderizan en el DOM.</p>
        <p>useEffect: efectos externos al render del componente.</p>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </article>

      <article className="card">
        <h2>useMemo</h2>
        <p>Para operaciones costosas que con mismo input retornan mismo output.</p>
        <p>Resultado: {memoValue}</p>
        <button onClick={() => setBase((prev) => prev + 1)}>Cambiar parámetro</button>
      </article>

      <article className="card">
        <h2>useCallback</h2>
        <p>Conserva referencia de función para evitar recreaciones innecesarias.</p>
        <p>Clicks: {clicks}</p>
        <ChildButton onClick={memoFn} />
      </article>

      <article className="card">
        <h2>useRef</h2>
        <p>
          Guarda valores mutables internos sin disparar re-render al cambiarlos.
        </p>
        <input ref={inputRef} placeholder="Enfócame con useRef" />
        <button onClick={() => inputRef.current?.focus()}>Focus</button>
        <button
          onClick={() => {
            hiddenCounter.current += 1
          }}
        >
          Incrementar ref interno
        </button>
        <p>Ref interno: {hiddenCounter.current} (no rerender inmediato)</p>
      </article>

      <article className="card">
        <h2>Detección de cambios</h2>
        <p>Se detectan en montaje, cambios de estado y cambios de parámetros.</p>
        <button onClick={() => setBase((prev) => prev + 1)}>Cambiar prop de Probe</button>
        <Probe value={base} />
      </article>

      <article className="card">
        <h2>Custom Hook</h2>
        <p>Reutiliza lógica con estado + efectos.</p>
        <p>Valor custom hook: {value}</p>
        <button onClick={inc}>+1</button>
        <button onClick={reset}>Reset</button>
      </article>
    </section>
  )
}
