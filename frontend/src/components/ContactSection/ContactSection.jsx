import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'

export default function ContactSection({ full = false }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    Swal.fire('Mensaje enviado', 'Gracias por escribirnos. Te responderemos pronto.', 'success')
    reset()
  }

  return (
    <section className={`contact-section ${full ? 'contact-full' : ''}`}>
      <div className="container">
        <div className="row gx-5">
          <div className="col-lg-6">
            <div className="contact-panel shadow-sm">
              <span className="eyebrow">Contacto</span>
              <h2>Escríbenos y reservamos tu cita.</h2>
              <p>Nos encanta responder a tus dudas sobre maquillaje permanente, cejas y pestañas.</p>
              <div className="contact-info">
                <p><strong>Teléfono:</strong> +54 123 456 789</p>
                <p><strong>Email:</strong> hola@studioelegance.com</p>
                <p><strong>Dirección:</strong> Avenida Principal 123, Ciudad</p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <form className="contact-form shadow-sm" onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input className="form-control" {...register('name', { required: true })} />
                {errors.name && <small className="text-danger">El nombre es obligatorio.</small>}
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" {...register('email', { required: true })} />
                {errors.email && <small className="text-danger">El email es obligatorio.</small>}
              </div>
              <div className="mb-3">
                <label className="form-label">Mensaje</label>
                <textarea className="form-control" rows="5" {...register('message', { required: true })} />
                {errors.message && <small className="text-danger">El mensaje es obligatorio.</small>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg">Enviar mensaje</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
