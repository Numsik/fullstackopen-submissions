import { useState } from 'react'


const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(8).fill(0))



  const randomnum = () => {
    setSelected(Math.floor(Math.random() * 8));
  }

  const setVote = () => {
    let newVotes = [...votes];
    newVotes[selected] += 1;
    setVotes(newVotes);
    console.log(votes)
    largestVote();
  }

  const largestVote = () =>{
    let largest = votes[0]
    let index = 0;
    for(let i = 0; i < votes.length; i++){
      if(largest < votes[i]){
        largest = votes[i];
        index = i;
      }
    }
    return(<> 
    {anecdotes[index]} <p>has {largest} votes</p>
    </>)

  }
  return (
    <div>
      {anecdotes[selected]}
      <p>{votes[selected]} votes</p>
      
      <button onClick={() => setVote()}>vote</button>
      <button onClick={() => randomnum()}>next anec dotes</button>

      <h3>Anecdote with the most votes</h3>
      {largestVote()}
      
    </div>
  )
}

export default App