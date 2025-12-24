import type { FC } from 'react'
import type { Tag } from '../types'

export type FilterBarProps = {
  keyword: string
  onKeywordChange: (value: string) => void
  onlyInStock: boolean
  onOnlyInStockChange: (value: boolean) => void
  activeTag?: Tag | '全部'
  onTagChange: (tag: Tag | '全部') => void
  availableTags: (Tag | '全部')[]
}

export const FilterBar: FC<FilterBarProps> = ({
  keyword,
  onKeywordChange,
  onlyInStock,
  onOnlyInStockChange,
  activeTag,
  onTagChange,
  availableTags,
}) => {
  return (
    <section className="filter-bar">
      <div className="filter-bar__search">
        <label className="filter-bar__label" htmlFor="keyword">
          搜索商品
        </label>
        <input
          id="keyword"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="输入名称或描述关键字..."
        />
      </div>

      <div className="filter-bar__right">
        <div className="filter-bar__tags">
          {availableTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={
                'filter-bar__tag-btn' +
                (activeTag === tag ? ' filter-bar__tag-btn--active' : '')
              }
              onClick={() => onTagChange(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <label className="filter-bar__checkbox">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => onOnlyInStockChange(e.target.checked)}
          />
          仅显示有货
        </label>
      </div>
    </section>
  )
}



