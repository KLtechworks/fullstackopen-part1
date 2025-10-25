// import { useState } from 'react'

// const App = () => {

//   const [ counter, setCounter ] = useState(0)


//   // setTimeout(
//   //   () => setCounter(counter + 1),
//   //   1000
//   // )

//   // console.log('rendering...', counter)

//   return (
//     <div>
//       <div>{counter}</div>
//       <button onClick={() => setCounter(counter + 1)}>
//         plus
//       </button>
//       <button onClick={() => setCounter(0)}>
//         zero
//       </button>
//     </div>
//   )
// }

// export default App

// import { useState } from 'react'

// const Display = ({ counter }) => <div>{counter}</div>

// const Button = ({ onClick, text }) => ( 
//   <button onClick={onClick}>
//     {text}
//   </button>
// )

// const App = () => {
//   const [counter, setCounter] = useState(0)

//   console.log('rendering with counter value', counter)

//   const increaseByOne = () => {

//     console.log('increasing, value before', counter)
//     setCounter(counter + 1)
//   }

//   const decreaseByOne = () => { 

//     console.log('decreasing, value before', counter)
//     setCounter(counter - 1)
//   }

//   const setToZero = () => {

//     console.log('resetting to zero, value before', counter)
//     setCounter(0)
//   }

//   return (
//     <div>
//       <Display counter={counter} />
//       <Button onClick={increaseByOne} text="plus" />
//       <Button onClick={setToZero} text="zero" />
//       <Button onClick={decreaseByOne} text="minus" />
//     </div>
//   )
// } 

// export default App

// import { useState } from 'react'

// const App = () => {
//   const [clicks, setClicks] = useState({
//     left: 0, right: 0
//   })

//   const handleLeftClick = () => {
//     const newClicks = { 
//       left: clicks.left + 1, 
//       right: clicks.right 
//     }
//     setClicks(newClicks)
//   }

//   // it can result in unexpected side effects
//   // const handleLeftClick = () => {
//   //   clicks.left++
//   //   setClicks(clicks)
//   // }

//   const handleRightClick = () => {
//     const newClicks = { 
//       left: clicks.left, 
//       right: clicks.right + 1 
//     }
//     setClicks(newClicks)
//   }

//   return (
//     <div>
//       {clicks.left}
//       <button onClick={handleLeftClick}>left</button>
//       <button onClick={handleRightClick}>right</button>
//       {clicks.right}
//     </div>
//   )
// }

// export default App

import { useState } from 'react'

const History =(props) => {
  if (props.allClicks.length === 0) {
    return (
      <div>
        the app is used by pressing the buttons
      </div>
    )
  }
  return (
    <div>
      button press history: {props.allClicks.join(' ')}
    </div>
  )
}

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button> 

const App = () => {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  // const [total, setTotal] = useState(0)
  const [allClicks, setAll] = useState([])


  const handleLeftClick = () => {
    setAll(allClicks.concat('L'))
    setLeft(left + 1)
    // setTotal(left + right)
    // const updatedLeft = left + 1
    // setLeft(updatedLeft)
    // setTotal(updatedLeft + right)
   
  }


  const handleRightClick = () => {
    setAll(allClicks.concat('R'))
    setRight(right + 1)
    // setTotal(left + right)
    // const updatedRight = right + 1
    // setRight(updatedRight)
    // setTotal(left + updatedRight)
  }

  return (
    <div>
      {left}
      {/* <button onClick={handleLeftClick}>left</button>
      <button onClick={handleRightClick}>right</button> */}
      <Button onClick={handleLeftClick} text="left" />
      <Button onClick={handleRightClick} text="right" />
      {right}

      {/* <p>{allClicks.join(' ')}</p> */}
      {/* <p>total {total} </p> */}
      <History allClicks={allClicks} />
    </div>
  )
}

export default App
