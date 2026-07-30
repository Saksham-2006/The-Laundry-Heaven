import { useState } from "react";
import BookServiceModal from "../components/BookCard/BookServiceModal";
import Card from "../components/BookCard/BookCard";
import laundry from "../assets/Services/laundry.png";
import dryclean from "../assets/Services/dryclean.png";
import shoe from "../assets/Services/shoe.png";
import sofa from "../assets/Services/sofa.png";
import curtain from "../assets/Services/curtain.png";
import iron from "../assets/Services/iron.png";
import bags from "../assets/Services/bags.png";
import car from "../assets/Services/car.png";
import carpet from "../assets/Services/carpet.png";
import kids from "../assets/Services/kids.png";
import leather from "../assets/Services/leather.png";
import silk from "../assets/Services/silk.png";
import wedding from "../assets/Services/wedding.png";
import blazer from "../assets/Services/blazer.png";
import wool from "../assets/Services/wool.png";
import winter from "../assets/Services/winter.png";

const services = [
  {
    img: laundry,
    title: "Laundry",
    price: "200"
  },
  {
    img: dryclean,
    title: "Dry Clean",
    price: "300"
  },
  {
    img: iron,
    title: "Steam Iron",
    price: "400"
  },
  {
    img: shoe,
    title: "Shoe Spa",
    price: "350"
  },
  {
    img: curtain,
    title: "Curtain Care",
    price: "250"
  },
  {
    img: sofa,
    title: "Sofa Spa",
    price: "400"
  },
  {
    img: bags,
    title: "Bag Revival",
    price: "400"
  },
  {
    img: dryclean,
    title: "Garment Care",
    price: "400"
  },
  {
    img: car,
    title: "Home and Auto Fabrics",
    price: "400"
  },
  {
    img: wedding,
    title: "Wedding Couture",
    price: "400"
  },
  {
    img: carpet,
    title: "Carpet Refresh",
    price: "400"
  },
  {
    img: leather,
    title: "Leather Care",
    price: "400"
  },
  {
    img: silk,
    title: "Silk and Satin Wear",
    price: "400"
  },
  {
    img: kids,
    title: "Kids Wear",
    price: "400"
  },
  {
    img: blazer,
    title: "Blazer & Suit Care",
    price: "400"
  },
  {
    img: wool,
    title: "Sweater & Wool Care",
    price: "400"
  },
  {
    img: winter,
    title: "Winter Wear Care",
    price: "400"
  }
];

export default function Services() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  return (
    <>
      <div className="mt-20 md:mt-30 text-center px-10">
        <h1 className="font-extrabold text-6xl mb-3">
          Our Services
        </h1>
        <h2 className="font-bold text-3xl mb-3">
          Complete Laundry Solutions
        </h2>
      </div>
      <div className="w-full flex justify-center flex-wrap mb-10">
        {services.map((service, index) => (
          <Card
            key={index}
            img={service.img}
            title={service.title}
            price={service.price}
            onBook={() => {
              setSelectedService(service);
              setIsModalOpen(true);
            }}
          />
        ))}
      </div>
      {isModalOpen && (
        <BookServiceModal
          service={selectedService}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
}