import { useState } from 'react'
import useSWR from 'swr'
import { api } from '../services/http'
import { useGetPostsQuery } from '../features/api/postsApi'

const swrFetcher = async (url: string) => {
  const response = await fetch(url)
  return response.json() as Promise<{ id: number; title: string }>
}

export function NetworkPage() {
  const [axiosTitle, setAxiosTitle] = useState('')
  const [axiosError, setAxiosError] = useState('')
  const [enableSWR, setEnableSWR] = useState(false)

  const { data: posts = [], isLoading: loadingPosts } = useGetPostsQuery(4)

  const { data: swrData, isValidating } = useSWR(
    enableSWR ? 'https://jsonplaceholder.typicode.com/todos/1' : null,
    swrFetcher,
    { revalidateOnFocus: false },
  )

  const runAxiosCall = async () => {
    setAxiosError('')
    try {
      const response = await api.get<{ title: string }>('/posts/1')
      setAxiosTitle(response.data.title)
    } catch (error) {
      setAxiosError((error as Error).message)
    }
  }

  return (
    <section className="grid">
      <article className="card">
        <h2>Axios + Interceptors</h2>
        <p>
          Axios simplifica llamadas al backend; aquí usamos instancia, API base e
          interceptores de request/response.
        </p>
        <button onClick={runAxiosCall}>Llamar /posts/1</button>
        {axiosTitle && <p>Título: {axiosTitle}</p>}
        {axiosError && <p className="error-text">{axiosError}</p>}
      </article>

      <article className="card">
        <h2>Redux Toolkit Query</h2>
        <p>Ideal cuando quieres centralizar cache y peticiones en Redux.</p>
        {loadingPosts ? (
          <p>Cargando posts...</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        )}
      </article>

      <article className="card">
        <h2>SWR</h2>
        <p>
          stale-while-revalidate: muestra cache y refresca solo cuando hay datos
          nuevos del endpoint.
        </p>
        <button onClick={() => setEnableSWR(true)}>Llamar endpoint SWR</button>
        {isValidating && <p>Revalidando...</p>}
        {swrData && <p>Todo: {swrData.title}</p>}
      </article>
    </section>
  )
}
