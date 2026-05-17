import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, RefreshCw, Filter } from 'lucide-react'
import productsData from './data/products.json'
import './App.css'

const brands = [
  { id: "arcteryx", name: "Arc'teryx", color: "#e63946" },
  { id: "salomon", name: "Salomon", color: "#2a9d8f" },
  { id: "tnf", name: "The North Face", color: "#e9c46a" },
  { id: "nike-acg", name: "Nike ACG", color: "#f4a261" },
  { id: "hoka", name: "Hoka", color: "#264653" },
  { id: "la-sportiva", name: "La Sportiva", color: "#9b59b6" },
  { id: "scarpa", name: "Scarpa", color: "#3498db" },
  { id: "altra", name: "Altra", color: "#1abc9c" }
]

function App() {
  const [selectedBrands, setSelectedBrands] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState('')

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const brandsParam = urlParams.get('brands')
    
    if (brandsParam) {
      const brandsFromUrl = brandsParam.split(',').map(b => b.trim())
      setSelectedBrands(brandsFromUrl)
    }
    
    setTimeout(() => {
      setFilteredProducts(productsData.products)
      setLastUpdated(new Date(productsData.lastUpdated).toLocaleDateString('zh-CN'))
      setIsLoading(false)
    }, 500)
  }, [])

  useEffect(() => {
    if (selectedBrands.length === 0) {
      setFilteredProducts(productsData.products)
    } else {
      const brandNames = selectedBrands.map(b => {
        const brand = brands.find(brand => brand.id === b)
        return brand ? brand.name : b
      })
      setFilteredProducts(productsData.products.filter(p => brandNames.includes(p.brand)))
    }

    const params = new URLSearchParams()
    if (selectedBrands.length > 0) {
      params.set('brands', selectedBrands.join(','))
    }
    const newUrl = params.toString() 
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname
    window.history.replaceState({}, '', newUrl)
  }, [selectedBrands])

  const toggleBrand = (brandId) => {
    setSelectedBrands(prev => 
      prev.includes(brandId)
        ? prev.filter(b => b !== brandId)
        : [...prev, brandId]
    )
  }

  const clearFilters = () => {
    setSelectedBrands([])
  }

  const generateShareLink = () => {
    const params = new URLSearchParams()
    if (selectedBrands.length > 0) {
      params.set('brands', selectedBrands.join(','))
    }
    const shareUrl = params.toString()
      ? `${window.location.origin}${window.location.pathname}?${params.toString()}`
      : window.location.origin
    navigator.clipboard.writeText(shareUrl)
    alert('分享链接已复制到剪贴板！')
  }

  const handleProductClick = (product) => {
    setSelectedProduct(product)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="logo-section"
          >
            <h1 className="logo">OutdoorKicks</h1>
            <p className="tagline">全球户外鞋履精选</p>
          </motion.div>
          
          <div className="header-actions">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={generateShareLink}
              className="share-button"
            >
              <Share2 size={18} />
              <span>分享</span>
            </motion.button>
          </div>
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="update-banner"
      >
        <RefreshCw size={14} />
        <span>数据更新时间: {lastUpdated}</span>
        <span className="product-count">共 {filteredProducts.length} 款产品</span>
      </motion.div>

      <section className="filter-section">
        <div className="filter-header">
          <Filter size={20} />
          <h2>品牌筛选</h2>
          {selectedBrands.length > 0 && (
            <button onClick={clearFilters} className="clear-filters">
              清除筛选 ({selectedBrands.length})
            </button>
          )}
        </div>
        
        <div className="brand-grid">
          {brands.map((brand, index) => (
            <motion.button
              key={brand.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleBrand(brand.id)}
              className={`brand-button ${selectedBrands.includes(brand.id) ? 'active' : ''}`}
              style={{
                '--brand-color': brand.color,
                borderColor: selectedBrands.includes(brand.id) ? brand.color : 'transparent'
              }}
            >
              <span className="brand-dot" style={{ backgroundColor: brand.color }}></span>
              <span className="brand-name">{brand.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      <main className="main-content">
        {isLoading ? (
          <div className="loading-container">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="loading-spinner"
            />
            <p>加载中...</p>
          </div>
        ) : (
          <motion.div 
            className="products-grid"
            layout
          >
            <AnimatePresence mode='popLayout'>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.03 }}
                  className="product-card"
                  onClick={() => handleProductClick(product)}
                  whileHover={{ y: -8 }}
                >
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <div className="product-overlay">
                      <span className="view-details">查看详情</span>
                    </div>
                  </div>
                  <div className="product-info">
                    <div 
                      className="product-brand"
                      style={{ 
                        backgroundColor: brands.find(b => b.name === product.brand)?.color || '#666'
                      }}
                    >
                      {product.brand}
                    </div>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-meta">
                      <span className="product-price">
                        ¥{product.priceCNY}
                      </span>
                      <span className="product-date">
                        {new Date(product.releaseDate).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedProduct(null)}>
                ×
              </button>
              <div className="modal-image-section">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>
              <div className="modal-details">
                <div 
                  className="modal-brand"
                  style={{
                    backgroundColor: brands.find(b => b.name === selectedProduct.brand)?.color || '#666'
                  }}
                >
                  {selectedProduct.brand}
                </div>
                <h2 className="modal-title">{selectedProduct.name}</h2>
                <p className="modal-description">{selectedProduct.description}</p>
                
                <div className="modal-pricing">
                  <div className="price-item">
                    <span className="price-label">美国售价</span>
                    <span className="price-value">${selectedProduct.priceUSD}</span>
                  </div>
                  <div className="price-item">
                    <span className="price-label">中国售价</span>
                    <span className="price-value">¥{selectedProduct.priceCNY}</span>
                  </div>
                </div>

                <div className="modal-release">
                  <span className="release-label">发售日期</span>
                  <span className="release-value">
                    {new Date(selectedProduct.releaseDate).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generateShareLink}
                  className="modal-share-button"
                >
                  <Share2 size={16} />
                  分享此产品
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="footer">
        <p>© 2025 OutdoorKicks - 全球户外鞋履精选</p>
        <p className="footer-note">每日自动更新 | 免费使用 | 无需注册</p>
      </footer>
    </div>
  )
}

export default App
