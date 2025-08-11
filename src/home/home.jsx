import { useNavigate } from 'react-router-dom';
import './home.css';

const Home = () => {
  const navigate = useNavigate();

  const goToSection = (section) => {
    navigate(`/${section}`);
  };

  return (
    <div className='main-container'>
      <h1 className='title'>Welcome to Our Store</h1>

      <div className='sections'>
        <div className='section-card' onClick={() => goToSection('mens')}>
          <div className='image-wrapper'>
            <img
              src='https://img.freepik.com/free-photo/fast-fashion-concept-with-man-clothing-store_23-2150871140.jpg?semt=ais_hybrid&w=740&q=80'
              alt="Men's Fashion"
            />
          </div>
          <div className='card-caption'>Men's Section</div>
        </div>

        <div className='section-card' onClick={() => goToSection('woman')}>
          <div className='image-wrapper'>
            <img
              src='https://img.freepik.com/free-photo/girl-with-shopping-bags-white-background_93675-131669.jpg'
              alt="Women's Fashion"
            />
          </div>
          <div className='card-caption'>Women's Section</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
