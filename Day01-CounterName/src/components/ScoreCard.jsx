import React, { useState } from 'react'

function ScoreCard(props) {
    const [score ,setScore] = useState(0);
    const increment = () => {
        if(props.turn) {
            setScore(score+1);
        }
    }
    setTimeout(()=>{
        props.onChange(score);
    })
    return (
        <div className='grid grid-rows-2'>
            <div className='grid grid-rows-2 gap-10 shadow-xl  rounded-xl gap-y-4 h-40 p-4 bg-white text-black font-sans font-bold text-l'> 
            <h3 className='row-span-1 flex justify-around '>Score {props.player}</h3>
            <h5 className='row-span-1 flex justify-around'>{score}</h5>
            </div>
            <button className='rounded bg-cyan-500 shadow-lg shadow-cyan-500/50 text-blue-50 h-1/4 w-1/2 mt-4 ml-auto mr-auto cursor-pointer'  onClick={increment} >Push</button>
        </div>

  )
}

export default ScoreCard