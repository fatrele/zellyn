import { Link } from 'react-router-dom';
import { Star, Heart, ShieldCheck } from 'lucide-react';
import { formatPrice } from '../api';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { toggleWishlist, isInWishlist, user } = useApp();
  const liked = isInWishlist(product.id);
  const rating = product.avg_rating || product.rating || 0;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div style={{ position: 'relative' }}>
        <img src={product.image || 'https://picsum.photos/seed/default/400/400'} alt={product.name} className="product-card-img" loading="lazy" />
        {user && <button onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          style={{ position:'absolute', top:10, right:10, background:'rgba(0,0,0,0.5)', border:'none', borderRadius:'50%', width:36, height:36, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}>
          <Heart size={18} fill={liked ? '#e84393' : 'none'} color={liked ? '#e84393' : '#fff'} />
        </button>}
      </div>
      <div className="product-card-body">
        <div className="product-card-badges">
          {product.bpom_number && <span className="badge badge-bpom"><ShieldCheck size={12} /> BPOM</span>}
          {product.halal === 1 && <span className="badge badge-halal">Halal</span>}
        </div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-price">
          {formatPrice(product.price)}
          {product.original_price && <span className="original">{formatPrice(product.original_price)}</span>}
        </div>
        <div className="product-card-meta">
          <span className="product-card-rating"><Star size={14} fill="#f5c842" /> {Number(rating).toFixed(1)}</span>
          <span className="product-card-sold">{(product.sold || 0).toLocaleString()} terjual</span>
        </div>
      </div>
    </Link>
  );
}
