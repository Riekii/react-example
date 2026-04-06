export function HomePage() {
  return (
    <section className="grid">
      <article className="card">
        <h2>¿Por qué React?</h2>
        <p>
          Porque es flexible, tiene curva de aprendizaje accesible y un ecosistema
          enorme para escalar desde apps pequeñas hasta proyectos enterprise.
        </p>
      </article>

      <article className="card">
        <h2>Mejores formas de compartir información</h2>
        <p>
          Prop drilling funciona, pero genera dependencia entre capas. Composition
          pattern con children permite encapsular lógica y reutilizar componentes.
        </p>
      </article>

      <article className="card">
        <h2>Arquitecturas que suelen salir en entrevista</h2>
        <ul>
          <li>Screaming architecture: carpetas nombradas por dominio de negocio.</li>
          <li>Clean architecture: dominio desacoplado de frameworks.</li>
          <li>Container/presentational: separar lógica de render.</li>
        </ul>
      </article>

      <article className="card">
        <h2>Compiladores (React 19+)</h2>
        <p>
          React Compiler busca optimizar memoización de forma automática. Aun así,
          entender useMemo y useCallback sigue siendo clave para entrevistas.
        </p>
      </article>
    </section>
  )
}
