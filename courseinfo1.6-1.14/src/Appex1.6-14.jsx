//1.6: unicafe step 1
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)

//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       <div>good {good}</div>
//       <div>neutral {neutral}</div>
//       <div>bad {bad}</div>
//     </div>
//   )
// }

// export default App

//1.7: unicafe step 2
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const Total = ({ all }) => <div>all {all}</div>

// const Average = ({average}) => <div>average {average}</div>

// const Positive = ({positive}) => <div> positive {positive} %</div>

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)
  
//   const allClicks = good + neutral + bad
//   const average = (good * 1 + neutral * 0 + bad * -1) / allClicks
//   const positive =  (good / allClicks) * 100


//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       <div>good {good}</div>
//       <div>neutral {neutral}</div>
//       <div>bad {bad}</div>
//       <Total all={allClicks} />
//       <Average average={average} />
//       <Positive positive={positive} />
      
//     </div>
//   )
// }

// export default App

//1.8: unicafe step 3
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const Statistics = ({ allClicks, average, positive }) => {
//   return (
//       <div>
//         <div>all {allClicks}</div> 
//         <div>average {average}</div> 
//         <div>positive {positive} %</div> 
//       </div>
//   )
// }

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)
  
//   const allClicks = good + neutral + bad
//   const average = (good * 1 + neutral * 0 + bad * -1) / allClicks
//   const positive =  (good / allClicks) * 100


//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       <div>good {good}</div>
//       <div>neutral {neutral}</div>
//       <div>bad {bad}</div>
//       <Statistics all={allClicks} average={average} positive={positive}/>
      
//     </div>
//   )
// }

// export default App


//1.9: unicafe step 4
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const Statistics = ({ allClicks, average, positive }) => {
//   return (
//       <div>
//         <div>all {allClicks}</div> 
//         <div>average {average}</div> 
//         <div>positive {positive} %</div> 
//       </div>
//   )
// }

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)
  
//   const allClicks = good + neutral + bad
//   const average = (good * 1 + neutral * 0 + bad * -1) / allClicks
//   const positive =  (good / allClicks) * 100


//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       { allClicks === 0 ? (<div>No feeback given</div>) : (
        
//         <div>
//           <div>good {good}</div>
//           <div>neutral {neutral}</div>
//           <div>bad {bad}</div>
//           <Statistics all={allClicks} average={average} positive={positive}/>
      
//         </div>
//       )}
//     </div>
//   )
// }

// export default App


// 1.10:unicafe step 5
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const StatisticLine = ({text, value}) => {
//   return (
//     <div>
//       <div>{text} {value}</div>
     
//     </div>
//   )
// }

// const Statistics = ({ good, neutral, bad, all, average, positive }) => {
//   return (
//       <div>
//         <StatisticLine text="good" value={good} />
//         <StatisticLine text="neutral" value={neutral} />
//         <StatisticLine text="bad" value={bad} />
//         <StatisticLine text="all" value={all} />
//         <StatisticLine text="average" value={average} />
//         <StatisticLine text="positive" value={`${positive}%`} />
        
//       </div>
//   )
// }

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)
  
//   const allClicks = good + neutral + bad
//   const average = (good * 1 + neutral * 0 + bad * -1) / allClicks
//   const positive =  (good / allClicks) * 100


//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       { allClicks === 0 ? (<div>No feeback given</div>) : (
        
//         <div>
          
//           <Statistics 
//             good={good} 
//             neutral={neutral} 
//             bad={bad}
//             all={allClicks} 
//             average={average} 
//             positive={positive}/>
      
//         </div>
//       )}
//     </div>
//   )
// }

// export default App

//1.11:unicafe step 6
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

// const StatisticLine = ({text, value}) => {
//   return (
//     <tr>
//       <td>{text} {value}</td>
     
//     </tr>
//   )
// }

// const Statistics = ({ good, neutral, bad, all, average, positive }) => {
//   return (
//       <table>
//         <tbody>
//           <StatisticLine text="good" value={good} />
//           <StatisticLine text="neutral" value={neutral} />
//           <StatisticLine text="bad" value={bad} />
//           <StatisticLine text="all" value={all} />
//           <StatisticLine text="average" value={average} />
//           <StatisticLine text="positive" value={`${positive}%`} />
//         </tbody>
//       </table>
//   )
// }

// const App = () => {
//   // save clicks of each button to its own state
//   const [good, setGood] = useState(0)
//   const [neutral, setNeutral] = useState(0)
//   const [bad, setBad] = useState(0)
  
//   const allClicks = good + neutral + bad
//   const average = (good * 1 + neutral * 0 + bad * -1) / allClicks
//   const positive =  (good / allClicks) * 100


//   return (
//     <div>
//       <h1>give feedback</h1>
//       <Button onClick={() => setGood(good + 1)} text="good" />
//       <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
//       <Button onClick={() => setBad(bad + 1)} text="bad" />
//       <h1>statistics</h1>
//       { allClicks === 0 ? (<div>No feeback given</div>) : (
        
//         <div>
          
//           <Statistics 
//             good={good} 
//             neutral={neutral} 
//             bad={bad}
//             all={allClicks} 
//             average={average} 
//             positive={positive}/>
      
//         </div>
//       )}
//     </div>
//   )
// }

// export default App

// 1.12:anecdotes step 1
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

// const getRandomInt = (min, max) => {
//   min = Math.ceil(min)
//   max = Math.floor(max)
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// const App = () => {
//   const anecdotes = [
//     'If it hurts, do it more often.',
//     'Adding manpower to a late software project makes it later!',
//     'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
//     'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
//     'Premature optimization is the root of all evil.',
//     'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
//     'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
//     'The only way to go fast, is to go well.'
//   ]
   
//   const [selected, setSelected] = useState(0)

//   const handleNextAnecdote = () => {
//     const randomIndex = getRandomInt(0, anecdotes.length - 1)
//     setSelected(randomIndex)
//   }

//   return (
//     <div>
//       {anecdotes[selected]}
//       <Button onClick={handleNextAnecdote} text="next anecdote" />
      
//     </div>
//   )
// }

// export default App

// 1.13:anecdotes step 2
// import { useState } from 'react'

// const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

// const getRandomInt = (min, max) => {
//   min = Math.ceil(min)
//   max = Math.floor(max)
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// const App = () => {
//   const anecdotes = [
//     'If it hurts, do it more often.',
//     'Adding manpower to a late software project makes it later!',
//     'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
//     'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
//     'Premature optimization is the root of all evil.',
//     'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
//     'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
//     'The only way to go fast, is to go well.'
//   ]
   
//   const [selected, setSelected] = useState(0)

//   const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))

//   const handleNextAnecdote = () => {
//     const randomIndex = getRandomInt(0, anecdotes.length - 1)
//     setSelected(randomIndex)
//   }

//   const handleVotes = () => {
//     const newVotes = [...votes]
//     newVotes[selected] += 1
//     setVotes(newVotes)
//   }

//   return (
//     <div>
//       {anecdotes[selected]}
//       <div>has {votes[selected]} votes</div>
//       <Button onClick={handleVotes} text="vote" />
//       <Button onClick={handleNextAnecdote} text="next anecdote" />
      
//     </div>
//   )
// }

// export default App

//1.14:anecdotes step 3
import { useState } from 'react'

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const getRandomInt = (min, max) => {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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

  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))

  const findMaxVote = () => {
    const maxVote = Math.max(...votes)
    return votes.indexOf(maxVote)
  }

  const handleNextAnecdote = () => {
    const randomIndex = getRandomInt(0, anecdotes.length - 1)
    setSelected(randomIndex)
  }

  const handleVotes = () => {
    const newVotes = [...votes]
    newVotes[selected] += 1
    setVotes(newVotes)
  }

  const hasVote = votes.some(vote => vote > 0)

  return (
    <div>
      <h1>Anecdote of the day</h1>
      {anecdotes[selected]}
      <div>has {votes[selected]} votes</div>
      <Button onClick={handleVotes} text="vote" />
      <Button onClick={handleNextAnecdote} text="next anecdote" />
      
      { hasVote ? (
        
        <div>
          <h1>Anecdote with most votes</h1>
          {anecdotes[findMaxVote()]}
          <div>has {votes[findMaxVote()]} votes</div>
      
        </div>
      ) : null }

    </div>
  )
}

export default App