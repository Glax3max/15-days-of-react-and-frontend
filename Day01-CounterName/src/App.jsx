import ScoreCard from "./components/ScoreCard"

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className="grid-flow-row">
        <div className="flex w-svw justify-center gap-4">
          <ScoreCard player="Player1" />
          <ScoreCard player="Player2" />
        </div>
        <div className="flex flex-col w-1">
            <button className="border">Start</button>
            <div className="border">Text Area</div>
        </div>
      </div>
    </>
  )
}

export default App
