export default function LazyChunk() {
  return (
    <div className="card">
      <h3>Componente cargado con lazy()</h3>
      <p>Este bloque se descarga solo cuando se renderiza dentro de Suspense.</p>
    </div>
  )
}
