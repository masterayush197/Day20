import React, { useState } from 'react'

function Score() {
        const [score,setScore]=useState(0);
    return (
    <div className='min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-500 via-purple-700 to-pink-500'>
        <div className="bg-white p-10 rounded-2xl shadow-md shadow-blue-950 text-center w-[400px] ">
            <h2 className='text-2xl font-bold text-orange-600 mb-2'>Cricket score</h2>
            <p className='hidden text-gray-500 mb-6'>
                State Example Using 
                <div className='font-bold'>useState</div>
            </p>
            <h1 className='text-7xl font-bold text-blue-600 mb-8'>{score}</h1>
            <button className='bg-green-500 px-7 py-3 text-lg font-semibold rounded-2xl shadow-[0_0_10px_rgba(84,32,24,1)] hover:bg-green-800 active:scale-95 transition-all duration-200 me-4' onClick={()=>{setScore(score+1)}}>Increment</button>
            <button className='bg-green-500 px-7 py-3 text-lg font-semibold rounded-2xl shadow-[0_0_10px_rgba(84,32,24,1)] hover:bg-green-800 active:scale-95 transition-all duration-200' onClick={()=>{setScore(score>0?score-1:0)}}>decrement</button>
            <button className='border-2 me-' onClick={()=>{setScore(0)}} >Reset</button>
        </div>
    </div>
  )
}

export default Score