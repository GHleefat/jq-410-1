import { Search, ShoppingCart, Heart, Bell, Settings, User, Home, Star, Filter } from 'lucide-react'

export default function DemoArea() {
  return (
    <div className="h-full overflow-y-auto bg-base-900 p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <DemoHeader />
        <SearchCard />
        <FormCard />
        <ScrollableContent />
        <ButtonGrid />
        <CheckboxRadioGroup />
      </div>
    </div>
  )
}

function DemoHeader() {
  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5 glow-border">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
            <Home size={18} className="text-accent" />
          </div>
          <div>
            <h1 className="font-code text-sm font-semibold text-gray-200">TrackLens Demo</h1>
            <p className="font-code text-[10px] text-gray-600">交互演示区域 — 尝试各种操作触发事件</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button id="btn-bell" className="rounded-lg bg-base-700/50 p-2 text-gray-500 transition-colors hover:bg-base-600 hover:text-accent" data-track="notification_click">
            <Bell size={16} />
          </button>
          <button id="btn-settings" className="rounded-lg bg-base-700/50 p-2 text-gray-500 transition-colors hover:bg-base-600 hover:text-accent" data-track="settings_click">
            <Settings size={16} />
          </button>
          <button id="btn-user" className="rounded-lg bg-base-700/50 p-2 text-gray-500 transition-colors hover:bg-base-600 hover:text-accent" data-track="user_click">
            <User size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

function SearchCard() {
  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5">
      <div className="mb-3 flex items-center gap-2">
        <Search size={14} className="text-gray-500" />
        <span className="font-code text-xs font-medium text-gray-400">搜索组件</span>
      </div>
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
        <input
          id="demo-search"
          type="text"
          placeholder="搜索商品、店铺..."
          className="w-full rounded-lg border border-base-600/40 bg-base-700/40 py-2.5 pl-9 pr-4 font-code text-xs text-gray-300 placeholder-gray-600 outline-none transition-all focus:border-accent/40 focus:bg-base-700/60"
          data-track="search_input"
        />
      </div>
      <div className="mt-3 flex gap-2">
        {['手机', '笔记本', '耳机', '平板'].map((tag) => (
          <button
            key={tag}
            className="rounded-md bg-base-700/40 px-3 py-1 font-code text-[10px] text-gray-500 transition-all hover:bg-accent/10 hover:text-accent"
            data-track={`hot_keyword_${tag}`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}

function FormCard() {
  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <Filter size={14} className="text-gray-500" />
        <span className="font-code text-xs font-medium text-gray-400">筛选表单</span>
      </div>

      <form
        id="demo-form"
        className="space-y-4"
        onSubmit={(e) => { e.preventDefault() }}
        data-track="filter_form_submit"
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block font-code text-[10px] text-gray-500">价格范围</label>
            <select
              id="price-range"
              className="w-full rounded-lg border border-base-600/40 bg-base-700/40 px-3 py-2 font-code text-xs text-gray-300 outline-none transition-all focus:border-accent/40"
              data-track="price_change"
            >
              <option value="">不限</option>
              <option value="0-100">0-100</option>
              <option value="100-500">100-500</option>
              <option value="500-1000">500-1000</option>
              <option value="1000+">1000+</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block font-code text-[10px] text-gray-500">排序方式</label>
            <select
              id="sort-by"
              className="w-full rounded-lg border border-base-600/40 bg-base-700/40 px-3 py-2 font-code text-xs text-gray-300 outline-none transition-all focus:border-accent/40"
              data-track="sort_change"
            >
              <option value="default">默认排序</option>
              <option value="price-asc">价格升序</option>
              <option value="price-desc">价格降序</option>
              <option value="sales">销量优先</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block font-code text-[10px] text-gray-500">备注</label>
          <textarea
            id="demo-textarea"
            rows={2}
            placeholder="输入备注信息..."
            className="w-full rounded-lg border border-base-600/40 bg-base-700/40 px-3 py-2 font-code text-xs text-gray-300 placeholder-gray-600 outline-none transition-all focus:border-accent/40 resize-none"
            data-track="note_input"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-accent/15 py-2.5 font-code text-xs font-medium text-accent transition-all hover:bg-accent/25"
          data-track="form_submit_btn"
        >
          提交筛选
        </button>
      </form>
    </div>
  )
}

function ScrollableContent() {
  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-code text-xs font-medium text-gray-400">商品列表（可滚动）</span>
        <span className="font-code text-[10px] text-gray-600">↓ 滚动试试</span>
      </div>
      <div
        id="product-list"
        className="h-44 space-y-2 overflow-y-auto rounded-lg border border-base-600/20 bg-base-900/50 p-3"
        data-track="product_list_scroll"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg border border-base-600/20 bg-base-800/40 p-3 transition-all hover:border-base-500/40"
            data-track={`product_item_${i + 1}`}
          >
            <div className="h-10 w-10 shrink-0 rounded-lg bg-gradient-to-br from-violet/20 to-sky/20 flex items-center justify-center">
              <ShoppingCart size={14} className="text-violet" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-code text-xs text-gray-300">商品 #{i + 1}</div>
              <div className="font-code text-[10px] text-gray-600">¥{(99 + i * 127).toFixed(2)} · 已售 {(1200 + i * 342)} 件</div>
            </div>
            <div className="flex items-center gap-1.5">
              <button className="rounded-md p-1.5 text-gray-600 transition-colors hover:text-rose" data-track={`fav_${i + 1}`}>
                <Heart size={12} />
              </button>
              <button className="rounded-md bg-accent/10 px-2 py-1 font-code text-[10px] text-accent transition-all hover:bg-accent/20" data-track={`add_cart_${i + 1}`}>
                加购
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ButtonGrid() {
  const buttons = [
    { label: '加入购物车', variant: 'accent' as const, icon: <ShoppingCart size={13} />, track: 'add_cart_main' },
    { label: '收藏', variant: 'rose' as const, icon: <Heart size={13} />, track: 'fav_main' },
    { label: '评价', variant: 'sky' as const, icon: <Star size={13} />, track: 'review_main' },
    { label: '分享', variant: 'violet' as const, icon: <Bell size={13} />, track: 'share_main' },
  ]

  const variantStyles = {
    accent: 'bg-accent/10 text-accent hover:bg-accent/20 border-accent/20',
    rose: 'bg-rose/10 text-rose hover:bg-rose/20 border-rose/20',
    sky: 'bg-sky/10 text-sky hover:bg-sky/20 border-sky/20',
    violet: 'bg-violet/10 text-violet hover:bg-violet/20 border-violet/20',
  }

  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5">
      <div className="mb-3">
        <span className="font-code text-xs font-medium text-gray-400">操作按钮组</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {buttons.map((btn) => (
          <button
            key={btn.label}
            className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 font-code text-xs transition-all active:scale-95 ${variantStyles[btn.variant]}`}
            data-track={btn.track}
          >
            {btn.icon}
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function CheckboxRadioGroup() {
  return (
    <div className="rounded-xl border border-base-600/30 bg-base-800/60 p-5">
      <div className="mb-3">
        <span className="font-code text-xs font-medium text-gray-400">多选 & 单选</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="mb-2 font-code text-[10px] text-gray-600">品牌偏好（多选）</div>
          <div className="space-y-2">
            {['Apple', 'Samsung', 'Xiaomi', 'Huawei'].map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer group" data-track={`brand_${brand.toLowerCase()}`}>
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded border-base-500 bg-base-700 text-accent accent-accent"
                  data-track={`brand_checkbox_${brand.toLowerCase()}`}
                />
                <span className="font-code text-xs text-gray-400 group-hover:text-gray-300">{brand}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 font-code text-[10px] text-gray-600">配送方式（单选）</div>
          <div className="space-y-2">
            {['标准配送', '快速配送', '当日达', '自提'].map((method) => (
              <label key={method} className="flex items-center gap-2 cursor-pointer group" data-track={`delivery_${method}`}>
                <input
                  type="radio"
                  name="delivery"
                  className="h-3.5 w-3.5 border-base-500 bg-base-700 text-accent accent-accent"
                  data-track={`delivery_radio_${method}`}
                />
                <span className="font-code text-xs text-gray-400 group-hover:text-gray-300">{method}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
