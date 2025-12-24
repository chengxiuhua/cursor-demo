import type { FC } from 'react'
import type { CartItem } from '../types'

export type CartPanelProps = {
  items: CartItem[]
  onIncrease: (productId: number) => void
  onDecrease: (productId: number) => void
  onClear: () => void
}

export const CartPanel: FC<CartPanelProps> = ({
  items,
  onIncrease,
  onDecrease,
  onClear,
}) => {
  const hasItems = items.length > 0

  return (
    <aside className="cart-panel">
      <div className="cart-panel__header">
        <h2>购物车222</h2>
        {hasItems && (
          <button
            type="button"
            className="cart-panel__clear-btn"
            onClick={onClear}
          >
            清空
          </button>
        )}
      </div>

      {hasItems ? (
        <ul className="cart-panel__list">
          {items.map((item) => (
            <li key={item.product.id} className="cart-panel__item">
              <div className="cart-panel__item-main">
                <span className="cart-panel__item-name">
                  {item.product.name}
                </span>
                <span className="cart-panel__item-price">
                  ¥{item.product.price} × {item.quantity}
                </span>
              </div>
              <div className="cart-panel__item-actions">
                <button
                  type="button"
                  onClick={() => onDecrease(item.product.id)}
                >
                  -
                </button>
                <span className="cart-panel__item-qty">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => onIncrease(item.product.id)}
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="cart-panel__empty">购物车还是空的，试着添加几件商品吧。</div>
      )}
    </aside>
  )
}


