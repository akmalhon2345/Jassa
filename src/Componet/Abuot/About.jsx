import React from 'react';
import './about.css'; // 'about.css' o'rniga 'carousel.css' ishlatish tavsiya etiladi
import 'bootstrap/dist/css/bootstrap.min.css';

import { Carousel } from 'react-bootstrap';

// Rasm fayllarining yo'llari. Rasmlaringizni assets papkasiga joylashtiring.
import food1 from '../../assets/food1.jpg';


const FoodCarousel = () => {
  return (
    <div className="carousel-container">
      <Carousel>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={food1}
            alt="Delicious Pasta"
          />
          <Carousel.Caption>
            <h3>Signature Pasta</h3>
            <p>Home-made pasta with truffle cream sauce.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={food1} // Rasmni o'zgartirish
            alt="Grilled Salmon"
          />
          <Carousel.Caption>
            <h3>Grilled Salmon</h3>
            <p>Fresh Atlantic salmon with lemon butter sauce.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={food1} // Rasmni o'zgartirish
            alt="Truffle Risotto"
          />
          <Carousel.Caption>
            <h3>Truffle Risotto</h3>
            <p>Arborio rice with black truffle and parmesan.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src={food1} // Rasmni o'zgartirish
            alt="Filet Mignon"
          />
          <Carousel.Caption>
            <h3>Filet Mignon</h3>
            <p>Premium beef cut with red wine reduction.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default FoodCarousel;