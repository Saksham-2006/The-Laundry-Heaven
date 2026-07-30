import book from "../../assets/book.svg";

function BookCard({ img, title, price, onBook }) {
  return (
    <div className="border-3 rounded-2xl p-3 m-5
                    md:w-72 sm:w-64
                    w-full max-w-80
                    flex flex-col justify-between">
      <div className="border-2 h-50 rounded-xl">
        <img
          src={img}
          alt={title}
          className="w-full h-49 object-cover rounded-lg"
        />
      </div>
      <div>
        <p className="text-lg font-bold p-2">{title}</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="border-2 border-r-0 px-3 py-1 rounded-l-lg bg-amber-200 w-full">
          <p>Starting Price: &#8377; {price}</p>
        </div>
        <button onClick={onBook} className="border-2 px-3 py-1 rounded-r-lg hover:bg-teal-400 bg-teal-300 flex">Book</button>
      </div>
    </div>
  );
}

export default BookCard;