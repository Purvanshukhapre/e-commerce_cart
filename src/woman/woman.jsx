import './woman.css';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux'; 
import { addItem } from '../action/action';

const products = [
  {
    id: 1,
    name: "Hand-Blocked Cotton Kurta",
    price: 1295,
    description:
      "Elegant long kurta made from soft mul cotton. Features hand-block print and side slits for a flowing fit.",
    image:
      "https://thevishnu.in/cdn/shop/articles/Hand-Blocked_Cotton_Mul_Long_Kurta.webp?v=1718963663",
  },
  {
    id: 2,
    name: "Floral Anarkali Gown",
    price: 1899,
    description:
      "Beautiful floor-length gown with floral prints. Semi-stitched for perfect fit. Ideal for festive wear.",
    image:
      "https://manmohitfashion.com/cdn/shop/products/il_794xN.4733970971_afkm.jpg?v=1680091430",
  },
  {
    id: 3,
    name: "Casual Ethnic Dress",
    price: 999,
    description:
      "Stylish yet comfortable ethnic dress for everyday wear. Lightweight cotton with breathable fabric.",
    image:
      "https://cdn.shopify.com/s/files/1/0341/4805/7228/files/2_jue_img1.png?v=1654151177",
  },
  {
    id: 4,
    name: "Silk Blend Saree",
    price: 2399,
    description:
      "Graceful silk blend saree with golden zari border. Comes with unstitched blouse piece.",
    image:
      "https://assets.myntassets.com/w_412,q_60,dpr_2,fl_progressive/assets/images/29558906/2024/6/5/53f54a32-3fbe-4432-9898-1a4c507548f11717591065710KALINIWovenDesignSilkBlendSaree1.jpg",
  },
  {
    id: 5,
    name: "Sleeveless Summer Kurti",
    price: 699,
    description:
      "Simple sleeveless kurti with embroidered neckline. Lightweight and perfect for summer days.",
    image:
      "https://www.vilgi.in/cdn/shop/files/DSC03291copy.jpg?v=1715927006",
  },
  {
    id: 6,
    name: "Designer Lehenga Choli",
    price: 3199,
    description:
      "Trendy lehenga choli set with mirror work. Ideal for weddings and festive occasions.",
    image:
      "https://wholetex.sgp1.cdn.digitaloceanspaces.com/full/anamika-vol-44-silk-designer-lehenga-choli-928.jpg",
  }
]

const Woman = () => {

  const dispatch = useDispatch();

  return (
    <div className='woman-page'>
      <header className='woman-header'>
        <Link className='cart-link' to='/cart'>
          🛒 Go to Cart
        </Link>
      </header>

      <h1 className='section-title'>Women's Collection</h1>

      <div className='product-grid'>
        {products.map((product) => (
          <div key={product.id} className='product-card'>
            <div className='product-image'>
              <img src={product.image} alt={product.name} />
            </div>
            <div className='product-info'>
              <h2>{product.name}</h2>
              <p className='product-desc'>{product.description}</p>
              <h3>₹ {product.price}</h3>
              <div className='product-actions'>
                <button
                  className='btn-add'
                  onClick={()=>{dispatch(addItem())}}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Woman;
