import './mens.css';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../action/action';

const products = [
  {
    id: 1,
    name: "White Cotton Shirt",
    price: 995,
    description:
      "A crisp white shirt is a must in your wardrobe. Crafted with 100% cotton fabric, with regular collar & cuffs. Available in half and full sleeves.",
    image:
      "https://uathayam.in/cdn/shop/files/LP_4614_9ebc497e-d745-44f3-bdc6-ef99ded1144f.jpg?v=1741864887",
  },
  {
    id: 2,
    name: "Formal Black Shirt",
    price: 1095,
    description:
      "Premium black shirt for formal occasions. Slim fit, wrinkle-resistant and breathable.",
    image:
      "https://m.media-amazon.com/images/I/91uIsD4Gp9L._UY1100_.jpg",
  },
  {
    id: 3,
    name: "Sky Blue Casual Shirt",
    price: 899,
    description:
      "Perfect for casual outings. Lightweight, breathable, and button-down style.",
    image:
      "https://4.imimg.com/data4/XI/HP/MY-34725502/mens-formal-shirt.jpg",
  },
  {
    id: 4,
    name: "Denim Jeans - Slim Fit",
    price: 1299,
    description:
      "Stylish denim jeans with a slim fit cut. Durable and comfortable for daily wear.",
    image:
      "https://wrogn.com/cdn/shop/files/1_6b8140c5-6f1f-4483-9452-2c5fa2f45e09.jpg?v=1749210688",
  },
  {
    id: 5,
    name: "Navy Blue Hoodie",
    price: 1599,
    description:
      "Soft fleece hoodie with drawstring and kangaroo pocket. Ideal for cooler weather.",
    image:
      "https://soulandpeace.com/cdn/shop/files/navy_309c8fc7-e164-4b14-93b3-32b58847adc2.jpg?v=1701348348",
  },
  {
    id: 6,
    name: "Olive Green Cargo Pants",
    price: 1199,
    description:
      "Functional and stylish cargo pants. Multiple pockets and relaxed fit for comfort.",
    image:
      "https://www.urbanofashion.com/cdn/shop/files/chicargo-06-olivegrn.png?v=1730807518",
  },
  {
    id: 7,
    name: "Classic Brown Leather Jacket",
    price: 2999,
    description:
      "Vintage-style brown leather jacket with a rugged finish and inner lining.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxYZgSY4Ib1kkiZfC4c-RtV3b0GOEkXe6ZmQ&s",
  },
  {
    id: 8,
    name: "Black Polo T-Shirt",
    price: 799,
    description:
      "Minimalistic black polo made with breathable cotton. Smart-casual essential.",
    image:
      "https://thehouseofrare.com/cdn/shop/files/prin-1-mens-polo-black27624_8f841e16-56b2-4875-9ff1-298ff5b7ef7d.jpg?v=1719483855",
  }
]

const Mens = () => {

  const dispatch = useDispatch();
  return (
    <div className='mens-page'>
      <header className='mens-header'>
        <Link className='cart-link' to='/cart'>
          🛒 Go to Cart
        </Link>
      </header>

      <h1 className='section-title'>Men's Collection</h1>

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
                <button className='btn-add' onClick={(()=>{dispatch(addItem())})}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Mens;
