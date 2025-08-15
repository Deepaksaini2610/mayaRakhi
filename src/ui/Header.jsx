import React, { useState } from 'react'

const Header = () => {
  const [showMenue , setShowMenue] = useState(false)
  return (
    <div className=" h-14 flex justify-between items-center font-light font-serif bg-amber-900 text-yellow-500 sticky top-0">
      <div className="text-2xl ml-10 cursor-pointer hover:text-yellow-300 lg:ml-10 h-8 ">
        <a>
          <h1 className="">mayaRakhi</h1>
        </a>
      </div>
      <div className=" rounded flex justify-center items-center gap-4 hidden md:block lg:block lg:gap-2 lg:flex md:flex md:gap-2">
        <input
          className="border-yellow-500 border-2 w-28 h-8 md:w-80 lg:w-80 rounded-2xl text-center"
          type="text"
          placeholder="search"
        />
        <button className="border-yellow-500 border-2 rounded-2xl w-20 h-8 hover:cursor-pointer  hover:text-yellow-300 md:w-24 lg:24 ">
          search
        </button>
      </div>
      <div className="  mr-10 h-8  relative">
        <ul
          className="  gap-4 font-se
        rif text-2xl hidden  md:hidden lg:block md:flex lg:flex "
        >
          <a>
            <li className="cursor-pointer hover:text-yellow-300">Home</li>
          </a>
          <a>
            <li className="cursor-pointer hover:text-yellow-300">About</li>
          </a>
          <a>
            <li className="cursor-pointer hover:text-yellow-300">Contact</li>
          </a>
          <a>
            <li className="cursor-pointer hover:text-yellow-300">Rakhi</li>
          </a>
        </ul>
        <div
          className="cursor-pointer absolute top-0 right-0 flex flex-col gap-1 lg:hidden items-center justify-center mt-2 hover:cursor-pointer   "
          onClick={() => {
            setShowMenue(true);
          }}
        >
          <span className="border-1  h-1 bg-yellow-500 border-yellow-500 w-10"></span>
          <span className="border-1  h-1 bg-yellow-500 border-yellow-500 w-10"></span>
          <span className="border-1  h-1 bg-yellow-500 border-yellow-500 w-10 "></span>
        </div>
      </div>
      {showMenue && (
        <div className='flex flex-col justify-between items-center '>
          <div className="absolute  top-0 left-0 w-full bg-yellow-900  ">
            <ul className="flex flex-col justify-center items-center">
              <a>
                <li>Home</li>
              </a>
              <a>
                <li>About</li>
              </a>
              <a>
                <li>Contact</li>
              </a>
              <a>
                <li>Rakhi</li>
              </a>
            </ul>
          </div>
          <div className='flex flex-col gap-2  absolute right-2 top-3 '
          onClick={()=>{setShowMenue(false)}}
          >
            <spam className="w-10 border-2 border-yellow-300 rotate-45"></spam>
            <spam className="w-10 border-2 border-yellow-300 rotate-115"></spam>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header
