import type { FC } from 'react'

export type ShopHeaderProps = {
  title: string
  subtitle?: string
  highlightKeyword?: string
  cartCount: number
  totalPrice: number
}

export const ShopHeader: FC<ShopHeaderProps> = ({
  title,
  subtitle,
  highlightKeyword,
  cartCount,
  totalPrice,
}) => {
  return (
    <header className="shop-header">
      <div className="shop-header__titles">
        <h1>{title}</h1>
        {subtitle && (
          <p className="shop-header__subtitle">
            {subtitle}
            {highlightKeyword && (
              <span className="shop-header__highlight">#{highlightKeyword}</span>
            )}
          </p>
        )}
      </div>
      <div className="shop-header__cart-summary">
        <span className="shop-header__cart-count">购物车：{cartCount} 件</span>
        <span className="shop-header__cart-total">
          合计：¥{totalPrice.toFixed(2)}
        </span>
      </div>
    </header>
  )
}



