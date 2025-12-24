import type { FC } from 'react'
import type { Product } from '../types'

export type ProductCardProps = {
  product: Product
  isInCart: boolean
  inCartQuantity: number
  onAddToCart: () => void
}

export const ProductCard: FC<ProductCardProps> = ({
  product,
  isInCart,
  inCartQuantity,
  onAddToCart,
}) => {
  const hasDiscount =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > product.price

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-card__image"
        />
        <div className="product-card__badges">
          {product.tags.map((tag) => (
            <span key={tag} className="product-card__badge">
              {tag}
            </span>
          ))}
          {!product.inStock && (
            <span className="product-card__badge product-card__badge--soldout">
              已售罄
            </span>
          )}
        </div>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__description">{product.description}</p>

        <div className="product-card__meta">
          <span className="product-card__rating">
            ★ {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <div className="product-card__footer">
          <div className="product-card__prices">
            <span className="product-card__price">¥{product.price}</span>
            {hasDiscount && (
              <span className="product-card__origin">
                ¥{product.originalPrice}
              </span>
            )}
          </div>

          <div className="product-card__actions">
            {isInCart && inCartQuantity > 0 && (
              <span className="product-card__incart">
                已加入 {inCartQuantity} 件
              </span>
            )}
            <button
              type="button"
              disabled={!product.inStock}
              onClick={onAddToCart}
            >
              {product.inStock ? '加入购物车' : '补货中'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}



