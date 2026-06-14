import { createContext, useContext, useState } from 'react'
import { createAppointment } from '../services/appointmentService'

const AppointmentContext = createContext(null)

export function AppointmentProvider({ children }) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submitAppointment = async (values) => {
    setIsSubmitting(true)
    try {
      const response = await createAppointment(values)
      return response
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AppointmentContext.Provider value={{ submitAppointment, isSubmitting }}>
      {children}
    </AppointmentContext.Provider>
  )
}

export function useAppointmentContext() {
  const context = useContext(AppointmentContext)
  if (!context) throw new Error('useAppointmentContext debe usarse dentro de AppointmentProvider')
  return context
}
