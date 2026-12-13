import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout.jsx'
import DeleteAccountPage from '../pages/DeleteAccountPage.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import PrivacyPage from '../pages/PrivacyPage.jsx'
import TermsPage from '../pages/TermsPage.jsx'

// En GitHub Pages el sitio vive en /TripJournalWeb/, así que el router
// necesita el mismo basename que Vite. Con dominio propio será '/'.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'terminos', element: <TermsPage /> },
        { path: 'privacidad', element: <PrivacyPage /> },
        { path: 'eliminar-cuenta', element: <DeleteAccountPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename },
)
