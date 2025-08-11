import "./cart.css";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const cartValue = useSelector((state)=> state.UpdateCart);

  const navigate = useNavigate();

  const mensSection = ()=>{
    navigate("/mens")
  }

  const womanSection = ()=>{
    navigate("/woman")
  }

  return (
    <div className="cart-container" style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <h1 className="cart-header">Shopping Cart</h1>

      <h1>{cartValue} item added to your cart</h1>

      <button className="btn btn-primary mt-3">Pay</button>

      <br /><br />

        <h1>Go Back</h1>

        <br />

        <div className="d-flex">

        <button onClick={mensSection} className="btn btn-warning mr-5">Men's</button>
        <button onClick={womanSection} className="btn btn-warning">Woman's</button>

      </div>
    </div>
  );
}

export default Cart;
