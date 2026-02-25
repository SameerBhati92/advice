import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [advice, setAdvice] = useState("Hi there! Click to get an advice.");

  async function getAdvice() {
    const res = await fetch('https://api.adviceslip.com/advice');
    const data = await res.json();
    setAdvice(data.slip.advice);
    setCount(count => count + 1)
  }

  return (
    <>
      <h1>{advice}</h1>
      <div>
        <button onClick={getAdvice}>Get Advice</button>
      </div>
      <Message count={count}/>
    </>
  )
}

function Message(props: {count: number}) {
  return (
    <>
      <p className='count-message'>
        You have read {props.count} peace of advice.
      </p>
    </>
  )
}

export default App
