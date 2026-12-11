import { useState } from "react"

const Button = (props) =>{
  return <>
  <button onClick={props.onClick}>{props.text}</button>
  </>

}

const StatisticsLine = ({text,value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = (props) => {
  let all = (props.good + props.neutral + props.bad)
  let average = (props.good * 1 + props.neutral * 0 + props.bad * (-1)) / all;
  let positiveStats = (props.good / all) * 100;
  if(all > 0){
      return <>
  

    <table>
      <tbody>
        <StatisticsLine text="good" value={props.good}/>
        <StatisticsLine text="neutral" value={props.neutral}/>
        <StatisticsLine text="bad" value={props.bad}/>

        <StatisticsLine text="all: " value={all}/>
        <StatisticsLine text="average: " value={average.toFixed(2)}/>
        <StatisticsLine text="positive: " value={positiveStats.toFixed(2)}/>
      </tbody>


    </table>

  </>

  }else return <p>No feedback given</p>;

}

function App() {

  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);


  

  const handleGood = () => {
    const updatedGood = good + 1;
    setGood(updatedGood);
  }

  const handleNeutral = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
  }
  const handleBad = () => {
    const updatedBad = bad + 1;
    setBad(updatedBad)
  }


  return (
    <>
    <h2>give feedback</h2>
    <Button onClick={handleBad} text="Bad"/>
    <Button onClick={handleGood} text="Good"/>
    <Button onClick={handleNeutral} text="Neutral"/>


    <h3>Statistics</h3>
    <Statistics good={good} bad={bad} neutral={neutral}/>


    </>
  )
}

export default App
