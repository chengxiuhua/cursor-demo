export type Tag = '新品' | '热卖' | '折扣' | '限时' | '推荐' | '啊啊啊'

export type Product = {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  imageUrl: string
  inStock: boolean
  rating: number
  reviewCount: number
  tags: Tag[]
}

export type CartItem = {
  product: Product
  quantity: number
}


