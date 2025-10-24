import { useEffect, useState } from "react"
import ScoreCard from "./components/ScoreCard"

function App() {

  const [turn1 , setTurn] = useState(false);
  const [turn2 , setTurn2] = useState(false);


  const [btn, setBtn] = useState("Start")
  const [theme,setTheme] = useState("green")
  const [value1,setValue1] = useState(0)
  const [value2,setValue2] = useState(0)
  const [text,setText] = useState("Both same")
  
  const handleStartBtn = () => {
      setTurn(true)
      setTurn2(false)
    setTimeout(()=> {
      setTurn(false)
      setTurn2(true)
    },5000)

    setTimeout(()=> {
      setTurn(false)
      setTurn2(false)
    },10000)
    setTheme(theme === "green" ? "red" : "green")
    setBtn(btn === "Strart" ? "Stop" : "Start")
  }
  const containerStyle = {
    '--bg-color': theme ,
  };

  
  useEffect(()=> {
    if(value1 > value2) {
    setText("Player1 scored high")
  }else if(value2 > value1){
    setText("Player2 scored high")
  }else{
    setText("Both have equal score")
  }
  },[value1,value2])
  return (
    <>
      <div className="grid grid-flow-row gap-7">
        <div className="flex w-svw justify-center gap-7">
          <ScoreCard player="Player1"  turn={turn1} value={value1} onChange={setValue1}/>
          <ScoreCard player="Player2"  turn={turn2} value={value2} onChange={setValue2}/>
        </div>
        <div className="flex flex-col items-center justify-center">
            <button  style={containerStyle} className="rounded bg-[var(--bg-color)] text-blue-50 p-2 shadow-lg shadow-indigo-500/50 w-18 cursor-pointer transition-all duration-300" onClick={handleStartBtn}>{btn}</button>
            <div className="text-center mt-5 w-2/3">{text}</div>
        </div>
      </div>
    </>
  )
}

export default App
