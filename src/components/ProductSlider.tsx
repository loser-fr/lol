import { useState, useRef } from "react";
import { products } from "@/data/products";
import "@/styles/slider.css";

const ProductSlider = () => {
  const [showDetail, setShowDetail] = useState(false);
  const [animationClass, setAnimationClass] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const showSlider = (type: 'next' | 'prev') => {
    if (isAnimating) return;

    setIsAnimating(true);
    setAnimationClass('');

    if (listRef.current) {
      const items = listRef.current.querySelectorAll('.item');
      if (items.length > 0) {
        if (type === 'next') {
          listRef.current.appendChild(items[0]);
          setAnimationClass('next');
        } else {
          listRef.current.prepend(items[items.length - 1]);
          setAnimationClass('prev');
        }
      }
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setIsAnimating(false);
      setAnimationClass('');
    }, 2000);
  };

  const handleNext = () => {
    showSlider('next');
  };

  const handlePrev = () => {
    showSlider('prev');
  };

  const handleSeeMore = () => {
    setAnimationClass('');
    setShowDetail(true);
  };

  const handleBack = () => {
    setShowDetail(false);
  };

  return (
    <>
      <div className={`carousel ${animationClass} ${showDetail ? 'showDetail' : ''}`}>
        <div className="list" ref={listRef}>
          {products.map((product) => (
            <div className="item" key={product.id}>
              <img src={product.image} alt={product.title} />
              <div className="introduce">
                <div className="topic">{product.topic}</div>
                <div className="des">{product.shortDescription}</div>
                <button className="seeMore" onClick={handleSeeMore}>
                  SEE MORE ↗
                </button>
              </div>
              <div className="detail">
                <div className="title">{product.title}</div>
                <div className="des">{product.longDescription}</div>
                <div className="specifications">
                  {product.specifications.map((spec, index) => (
                    <div key={index}>
                      <p>{spec.label}</p>
                      <p>{spec.value}</p>
                    </div>
                  ))}
                </div>
                <div className="checkout">
                  <button>ADD TO CART</button>
                  <button>CHECKOUT</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="arrows">
          <button
            id="prev"
            onClick={handlePrev}
            disabled={isAnimating}
            style={{ pointerEvents: isAnimating ? 'none' : 'auto' }}
          >
            &lt;
          </button>
          <button
            id="next"
            onClick={handleNext}
            disabled={isAnimating}
            style={{ pointerEvents: isAnimating ? 'none' : 'auto' }}
          >
            &gt;
          </button>
          <button id="back" onClick={handleBack}>See All ↗</button>
        </div>
      </div>
    </>
  );
};

export default ProductSlider;
