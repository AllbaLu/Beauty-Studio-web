import { ServicesProvider } from './context/ServicesContext'
import { ReviewsProvider } from './context/ReviewsContext'
import { BlogProvider } from './context/BlogContext'
import { AppointmentProvider } from './context/AppointmentContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <ServicesProvider>
      <ReviewsProvider>
        <BlogProvider>
          <AppointmentProvider>
            <AppRoutes />
          </AppointmentProvider>
        </BlogProvider>
      </ReviewsProvider>
    </ServicesProvider>
  )
}

export default App
