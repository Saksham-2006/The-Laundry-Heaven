import washingMachine from "../assets/About/washingMachine.png";
import laundry from "../assets/About/laundry.png";
import FlowingMenu from "../components/FlowingMenu/FlowingMenu";

export default function About() {
  const demoItems = [
    { link: '/services', text: 'Professional Laundry Service', image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Premium Dry Cleaning', image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Steam Ironing & Pressing', image: 'https://images.unsplash.com/photo-1611090925566-b1fc31065f63?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Delicate Fabric Care', image: 'https://plus.unsplash.com/premium_photo-1679056835084-7f21e64a3402?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Curtain & Blanket Cleaning', image: 'https://plus.unsplash.com/premium_photo-1670512215279-7bbb677d52de?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Pickup & Delivery Service', image: 'https://images.unsplash.com/photo-1659353740953-c93814e4a2a5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { link: '/services', text: 'Express Same-Day Service', image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
  ];
  return (
    <>
      <div className="md:mt-20 mt-10 flex flex-col lg:flex-row items-center justify-center md:mb-0 mb-20">
        <div className="w-[80vw] text-center lg:text-start lg:w-[40vw] m-10 md:mb-10 mb-0">
          <h1 className="font-extrabold text-7xl mb-10">
            About
          </h1>
          <h2 className="font-bold text-5xl mb-3">
            About Laundry Basket & Drycleaners
          </h2>
          <p className="font-medium text-2xl mb-5">
            At Laundry Basket & Drycleaners, we believe laundry should be one less thing to worry about. Our goal is simple—to provide reliable, affordable, and high-quality laundry and dry cleaning services that save you time while keeping your clothes looking their best.

            Whether it's your everyday wear, office attire, delicate fabrics, or special occasion garments, every item is treated with the utmost care and attention.
          </p>
        </div>
        <div className="flex m-5 lg:m-20">
          <img
            src={washingMachine}
            alt="laundry"
            className="w-80 lg:w-100 h-auto"
          />
        </div>
      </div>
      <div className="mb-20">
        <div className="text-center mb-5">
          <h2 className="text-5xl font-bold p-3">OUR STORY</h2>
        </div>
        <div className="flex justify-center">
          <div className="flex items-center w-250 md:flex-row flex-col">
            <img src={laundry} alt="" className="w-80 lg:w-100" />
            <p className="font-medium text-2xl mb-5 md:text-right text-center p-10">
              At Laundry Basket & Drycleaners, we believe laundry should be one less thing to worry about. Our goal is simple—to provide reliable, affordable, and high-quality laundry and dry cleaning services that save you time while keeping your clothes looking their best.

              Whether it's your everyday wear, office attire, delicate fabrics, or special occasion garments, every item is treated with the utmost care and attention.
            </p>
          </div>
        </div>
      </div>
      <div className="mb-10">
        <div className="text-center mb-10">
          <h2 className="text-5xl font-bold">What We Offer</h2>
        </div>
        <div className="">
          <div className="">
            <div style={{ height: '600px', position: 'relative' }}>
              <FlowingMenu items={demoItems}
                speed={15}
                textColor="#ffffff"
                bgColor="#120F17"
                marqueeBgColor="#ffffff"
                marqueeTextColor="#120F17"
                borderColor="#ffffff"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mb-10">
        <div className="text-center">
          <h2 className="text-5xl font-bold">VISIT US</h2>
        </div>
        <div className="flex W-250">
          <p className="font-medium text-2xl mb-5 text-center p-10">
            We welcome you to visit our store or schedule a pickup at your convenience. Experience the difference that professional garment care can make.
          </p>
        </div>
      </div>
    </>
  );
}