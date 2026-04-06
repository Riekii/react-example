import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const formSchema = z.object({
  email: z.email('Correo no válido'),
  age: z.coerce.number().int().min(18, 'Debe ser mayor de edad'),
})

type FormInput = z.input<typeof formSchema>
type FormOutput = z.output<typeof formSchema>

export function FormsPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<FormInput, undefined, FormOutput>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  })

  const onSubmit = (data: FormOutput) => {
    alert(`Datos válidos: ${JSON.stringify(data, null, 2)}`)
  }

  return (
    <section className="grid">
      <article className="card">
        <h2>React Hook Form + Zod</h2>
        <p>
          useForm maneja estado del formulario y Zod valida estructura/tipos.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="form-grid">
          <label>
            Email
            <input type="email" {...register('email')} />
          </label>
          {errors.email && <small className="error-text">{errors.email.message}</small>}

          <label>
            Edad
            <input type="number" {...register('age')} />
          </label>
          {errors.age && <small className="error-text">{errors.age.message}</small>}

          <button type="submit" disabled={!isValid}>
            Enviar
          </button>
        </form>
        <p>watch(): {JSON.stringify(watch())}</p>
      </article>
    </section>
  )
}
