import React from 'react'

const Navbar = () => {
  return (
    <>
      <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40 shadow-lg h-16 fixed">
        <div className="flex justify-between font-bold">
            <h1 className="text-2xl cursor-pointer ">Word<span className="text-3xl text-green-800">To</span>PDF</h1>
            <h1 className="text-2xl cursor-pointer hover:scale-125 duration-200 ">Home</h1>
        </div>

      </div>
    </>
  )
}

export default Navbar
