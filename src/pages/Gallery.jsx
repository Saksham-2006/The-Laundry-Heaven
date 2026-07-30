import Masonry from "../components/Masonry/Masonry";

export default function Gallery() {
  const items = [
    {
      id: "1",
      img: "https://images.unsplash.com/photo-1785328460335-56f80d7e3eae?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 400,
    },
    {
      id: "2",
      img: "https://images.unsplash.com/photo-1785142893942-dd29da7e38a6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 250,
    },
    {
      id: "3",
      img: "https://plus.unsplash.com/premium_photo-1751906803829-4c854cf752e3?q=80&w=1123&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 600,
    },
    {
      id: "4",
      img: "https://images.unsplash.com/photo-1785370145077-1a43b8d21873?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 300,
    },
    {
      id: "5",
      img: "https://images.unsplash.com/photo-1785142893946-d69eea3f7ec4?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 450,
    },
    {
      id: "6",
      img: "https://images.unsplash.com/photo-1779896412431-3160ade4ca01?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 700,
    },
    {
      id: "7",
      img: "https://images.unsplash.com/photo-1785327831299-eddf16a18328?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 550,
    },
    {
      id: "8",
      img: "https://images.unsplash.com/photo-1785328426636-2719ae98a12c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 500,
    },
    {
      id: "9",
      img: "https://images.unsplash.com/photo-1785294475909-a7347a4dc70d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 500,
    },
    {
      id: "10",
      img: "https://images.unsplash.com/photo-1785183619731-985f3ac9a066?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 200,
    },
    {
      id: "11",
      img: "https://images.unsplash.com/photo-1785369989105-0672edb94ec2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      height: 500,
    },
  ];

  return (
    <div className="mt-20 md:mt-30">
      <div className="text-center px-10 mb-10">
        <h1 className="font-extrabold text-6xl mb-3">
          Gallery
        </h1>

        <h2 className="font-bold text-3xl max-w-4xl mx-auto">
          A glimpse into the care, precision, and professionalism behind every
          garment we clean.
        </h2>
      </div>

      <div className="w-full px-4 pb-20">
        <Masonry
          items={items}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover
          hoverScale={0.95}
          blurToFocus
          colorShiftOnHover={false}
        />
      </div>
    </div>
  );
}