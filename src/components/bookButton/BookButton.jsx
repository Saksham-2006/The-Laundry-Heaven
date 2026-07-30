import React from 'react';

const BookButton = () => {
  return (
    <button className="relative rounded-full bg-teal-500 px-4 py-2 font-mono font-bold text-white transition-colors duration-300 ease-linear before:absolute before:right-1/2 before:top-1/2 before:-z-1 before:h-3/4 before:w-2/3 before:-translate-y-1/2 before:translate-x-1/2 before:animate-ping before:rounded-full before:bg-teal-500 hover:bg-teal-700 hover:before:bg-teal-700 z-0 cursor-pointer">
      BOOK NOW
    </button>
  );
}

export default BookButton;
