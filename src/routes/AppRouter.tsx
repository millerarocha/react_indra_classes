import { Route, Routes } from 'react-router-dom'
import { CharactersProvider } from '../features/characters/presentation/context/CharactersProvider'
import { CharacterDetailPage } from '../features/characters/presentation/pages/CharacterDetailPage'
import { CatalogPage } from '../pages/CatalogPage'

export function AppRouter() {
  return (
    <CharactersProvider>
      <Routes>
        {/* Cada Route relaciona una URL con la página que debe mostrar React. */}
        <Route path="/" element={<CatalogPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
      </Routes>
    </CharactersProvider>
  )
}
