import { useForm } from 'react-hook-form'
import Swal from 'sweetalert2'
import useAppointments from '../../hooks/useAppointments'

const services = [
  'Powder Brows',
  'Ombre Brows',
  'Microblading',
  'Combo Brows',
  'Lip Blush',
  'Delineado Permanente Superior',
  'Clásicas',
  'Hybrid',
  'Volumen',
]

export default function AppointmentSection() {
  const { submitAppointment, isSubmitting } = useAppointments()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (values) => {
    try {
      await submitAppointment(values)
      Swal.fire('¡Solicitud enviada!', 'Tu cita ha sido registrada correctamente.', 'success')
      reset()
    } catch (error) {
      Swal.fire('Error', 'No se pudo enviar la solicitud. Intenta de nuevo más tarde.', 'error')
    }
  }

  return (
    <section className="page-section appointment-section bg-light">
      <div className="container">
        <div className="section-header text-center mb-5">
          <span className="eyebrow">Agendar Cita</span>
          <h2 className="section-title">Reserva tu experiencia premium</h2>
          <p className="section-copy">Elige tu servicio, fecha y hora para recibir un tratamiento exclusivo.</p>
        </div>
        <form className="row g-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="col-md-6">
            <label className="form-label">Nombre</label>
            <input className="form-control" {...register('client_name', { required: true })} />
            {errors.client_name && <small className="text-danger">El nombre es obligatorio.</small>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Teléfono</label>
            <input className="form-control" {...register('phone', { required: true })} />
            {errors.phone && <small className="text-danger">El teléfono es obligatorio.</small>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" {...register('email', { required: true })} />
            {errors.email && <small className="text-danger">El email es obligatorio.</small>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Servicio</label>
            <select className="form-select" {...register('service', { required: true })}>
              <option value="">Selecciona un servicio</option>
              {services.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service && <small className="text-danger">Elige un servicio.</small>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Fecha</label>
            <input type="date" className="form-control" {...register('appointment_date', { required: true })} />
            {errors.appointment_date && <small className="text-danger">La fecha es obligatoria.</small>}
          </div>
          <div className="col-md-6">
            <label className="form-label">Hora</label>
            <input type="time" className="form-control" {...register('hour', { required: true })} />
            {errors.hour && <small className="text-danger">La hora es obligatoria.</small>}
          </div>
          <div className="col-12">
            <label className="form-label">Comentarios</label>
            <textarea className="form-control" rows="4" {...register('notes')} />
          </div>
          <div className="col-12 text-center">
            <button type="submit" className="btn btn-primary btn-lg" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
