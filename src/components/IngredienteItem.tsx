import { useState } from 'react'
import type { Ingrediente } from '../services/spoonacular'

type IngredienteItemProps = {
  ingrediente: Ingrediente
}

function getImageUrl(image?: string | null): string {
  if (!image) {
    return ''
  }

  if (
    image.startsWith('https://') ||
    image.startsWith('http://')
  ) {
    return image
  }

  return (
    'https://img.spoonacular.com/ingredients_100x100/' +
    encodeURIComponent(image)
  )
}

function IngredienteItem({
  ingrediente,
}: IngredienteItemProps) {
  const [imageError, setImageError] = useState(false)
  const imageUrl = getImageUrl(ingrediente.image)

  return (
    <li className="ingredient-item">
      <span className="ingredient-item__icon" aria-hidden="true">
        {imageUrl && !imageError ? (
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <span>🥣</span>
        )}
      </span>

      <span className="ingredient-item__text">
        {ingrediente.original}
      </span>
    </li>
  )
}

export default IngredienteItem