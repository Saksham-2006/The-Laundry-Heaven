import React from "react";
import styled from "styled-components";
import eco from "../../assets/eco.svg";
import delivery from "../../assets/delivery.svg";
import money from "../../assets/money.svg";
import sameDay from "../../assets/sameDay.svg";

const cards = [
  {
    title: "Same-Day Service",
    subtitle: "Get your clothes cleaned, freshened, and ready to wear within the same day with our fast and reliable service.",
    imag: sameDay
  },
  {
    title: "Eco-Friendly Cleaning",
    subtitle: "We use safe, eco-friendly cleaning methods that protect your clothes while being gentle on the environment.",
    imag: eco
  },
  {
    title: "Doorstep Pickup & Delivery",
    subtitle: "Enjoy hassle-free laundry care with convenient pickup and delivery right from your doorstep.",
    imag: delivery
  },
  {
    title: "Affordable Pricing",
    subtitle: "Quality cleaning at budget-friendly prices with transparent rates and no hidden charges.",
    imag: money
  }
];

const Card = () => {
  return (
    <StyledWrapper>
      <div
        className="slider"
        style={{
          "--width": "330px",
          "--height": "440px",
          "--quantity": cards.length,
        }}
      >
        <div className="list">
          {cards.map((card, index) => (
            <div
              className="item"
              key={index}
              style={{
                "--position": index + 1,
              }}
            >
              <div
                className="card"
              >
                <div className="title flex justify-center">
                  <img src={card.imag} alt="eco" width='250px'/>
                </div>
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  width: 100%;
  h3{
    margin: 10px;
    font-weight: 700;
  }
  p{
    margin-left: 10px;
    margin-right: 10px;
    margin-bottom: 10px;
  }
  .title{
    border-bottom: solid black 4px;
    width: 325px;
    height: 290px;
  }
  .slider {
    width: 100%;
    height: var(--height);
    overflow: hidden;
    position: relative;
  }

  .list {
    width: 100%;
    min-width: calc(var(--width) * var(--quantity));
    height: 100%;
    position: relative;
  }

  .item {
    position: absolute;
    width: var(--width);
    height: var(--height);
    left: 100%;
    animation: autoRun 15s linear infinite;
    animation-delay: calc(
      (15s / var(--quantity)) * (var(--position) - 1) - 15s
    );
    transition: filter 0.4s;
  }

  @keyframes autoRun {
    from {
      left: 100%;
    }
    to {
      left: calc(var(--width) * -1);
    }
  }


  .card {
    width: 100%;
    height: 100%;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    border: solid black 4px;
  }

  .card h3 {
    margin-bottom: 10px;
    font-size: 22px;
  }

  .card p {
    font-size: 15px;
    opacity: 0.9;
  }

  @media (max-width: 768px) {
    .slider {
      --width: 170px;
      --height: 170px;
    }

    .card h3 {
      font-size: 18px;
    }

    .card p {
      font-size: 13px;
    }
  }
`;

export default Card;