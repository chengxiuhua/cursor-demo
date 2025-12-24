import { useMemo, useState } from 'react'
import './App.css'
import type { CartItem, Product, Tag } from './types'
import { ShopHeader } from './components/ShopHeader'
import { FilterBar } from './components/FilterBar'
import { ProductGrid } from './components/ProductGrid'
import { CartPanel } from './components/CartPanel'

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: '极简亲肤 T 恤',
    description: '100% 精梳棉，日常通勤与居家皆宜。',
    price: 129,
    originalPrice: 159,
    imageUrl:
      'https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800',
    inStock: true,
    rating: 4.7,
    reviewCount: 328,
    tags: ['热卖', '推荐'],
  },
  {
    id: 2,
    name: '轻量运动跑鞋',
    description: '回弹缓震中底，适合日常跑步与城市行走。',
    price: 399,
    originalPrice: 499,
    imageUrl:
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    inStock: true,
    rating: 4.9,
    reviewCount: 1021,
    tags: ['热卖', '限时'],
  },
  {
    id: 3,
    name: '都市通勤背包',
    description: '内置电脑隔层与多功能收纳，防泼水面料。',
    price: 289,
    imageUrl:
      'https://images.pexels.com/photos/6311655/pexels-photo-6311655.jpeg?auto=compress&cs=tinysrgb&w=800',
    inStock: true,
    rating: 4.5,
    reviewCount: 187,
    tags: ['新品', '推荐'],
  },
  {
    id: 4,
    name: '居家香氛蜡烛套装',
    description: '三种香型可选，放松身心，提升空间氛围感。',
    price: 199,
    originalPrice: 259,
    imageUrl:
      'https://images.pexels.com/photos/6954148/pexels-photo-6954148.jpeg?auto=compress&cs=tinysrgb&w=800',
    inStock: false,
    rating: 4.3,
    reviewCount: 96,
    tags: ['折扣'],
  },
]

function App() {
  const [products] = useState<Product[]>(MOCK_PRODUCTS)
  // 初始不带关键字
  const [keyword, setKeyword] = useState('')
  // 初始不过滤库存（与模板默认体验更一致的话可以再调）
  const [onlyInStock, setOnlyInStock] = useState(true)
  // 初始标签为「全部」
  const [activeTag, setActiveTag] = useState<Tag | '全部'>('全部')
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (onlyInStock && !p.inStock) return false
      if (activeTag !== '全部' && !p.tags.includes(activeTag)) return false
      if (!keyword.trim()) return true
      const lower = keyword.toLowerCase()
      return (
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower)
      )
    })
  }, [products, keyword, onlyInStock, activeTag])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  const totalPrice = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      ),
    [cartItems],
  )

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existed = prev.find((i) => i.product.id === product.id)
      if (!existed) {
        return [...prev, { product, quantity: 1 }]
      }
      return prev.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
  }

  const handleIncrease = (productId: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  const handleDecrease = (productId: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const handleClearCart = () => setCartItems([])

  // 只保留正常的几个标签
  const tagsForFilter: (Tag | '全部')[] = useMemo(
    () => ['全部', '新品', '热卖', '折扣', '限时', '推荐'],
    [],
  )

  return (
    <div className="shop-page">
      <ShopHeader
        title="Cursor 电商示例"
        subtitle="用于测试可视化面板和 props 的小型电商界面示例"
        highlightKeyword="props"
        cartCount={cartCount}
        totalPrice={totalPrice}
      />

      <FilterBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        onlyInStock={onlyInStock}
        onOnlyInStockChange={setOnlyInStock}
        activeTag={activeTag}
        onTagChange={setActiveTag}
        availableTags={tagsForFilter}
      />

      <div className="shop-content">
        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
        />

        <CartPanel
          items={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onClear={handleClearCart}
        />
      </div>
    </div>
  )
}

export default App
