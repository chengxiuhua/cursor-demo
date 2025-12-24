import type { FC } from 'react'
import type { Product } from '../types'
import { ProductCard } from './ProductCard'

export type ProductGridProps = {
  products: Product[]
  onAddToCart: (product: Product) => void
}

export const ProductGrid: FC<ProductGridProps> = ({ products, onAddToCart }) => {
  const hasProducts = products.length > 0

  return (
    <section className="product-grid">
      <div className="product-grid__header">
        <h2>精选商品</h2>
        <span className="product-grid__count">共 {products.length} 件</span>
      </div>

      {hasProducts ? (
        <div className="product-grid__list">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isInCart={false}
              inCartQuantity={0}
              onAddToCart={() => onAddToCart(product)}
            />
          ))}
        </div>
      ) : (
        <div className="product-grid__empty">未找到符合条件的商品。</div>
      )}
    </section>
  )
}



