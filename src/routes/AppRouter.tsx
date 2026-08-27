import { Route, Routes } from 'react-router-dom'
import { CatalogPage } from '../pages/CatalogPage'

export function AppRouter() {
  return (
    <Routes>
      {/* Cada Route relaciona una URL con la página que debe mostrar React. */}
      <Route path="/" element={<CatalogPage />} />
    </Routes>
  )
}
