import './App.css';
import Home from './home/home';
import { Route,Routes } from 'react-router-dom';
import Mens from './mens/mens';
import Woman from './woman/woman';
import Cart from './cart/cart';

const App =()=>{


  return(
    <>
    

    <Routes>

      <Route path='/' element={<Home/>}></Route>
      <Route path='/mens' element={<Mens/>}></Route>
      <Route path='/woman' element={<Woman/>}></Route>
      <Route path='/cart' element={<Cart/>}></Route>

    </Routes>
    
    </>
  )
}
export default App;