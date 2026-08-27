import type { CharacterDetail } from '../domain/entities/CharacterDetail'

const API_URL = import.meta.env.VITE_API_URL

interface RickAndMortyPlaceDto {
  name: string
  url: string
}

interface RickAndMortyCharacterDto {
  id: number
  name: string
  status: string
  species: string
  type: string
  gender: string
  origin: RickAndMortyPlaceDto
  location: RickAndMortyPlaceDto
  image: string
  episode: string[]
  created: string
}

function mapCharacterDetail(character: RickAndMortyCharacterDto): CharacterDetail {
  return {
    id: character.id,
    name: character.name,
    status: character.status,
    species: character.species,
    type: character.type,
    gender: character.gender,
    origin: character.origin,
    location: character.location,
    image: character.image,
    episode: character.episode,
    created: character.created,
  }
}

// Infraestructura: esta función conoce HTTP; las páginas solo consumen el modelo de dominio.
export async function fetchCharacterById(
  characterId: number,
  signal: AbortSignal,
): Promise<CharacterDetail | null> {
  const response = await fetch(`${API_URL}/character/${characterId}`, { signal })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`)
  }

  const character = (await response.json()) as RickAndMortyCharacterDto

  return mapCharacterDetail(character)
}
