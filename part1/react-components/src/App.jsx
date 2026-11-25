// const Hello = (prop) => {
//   // const bornYear = () => {
//   //   const yearNow = new Date().getFullYear()
//   //   return yearNow - props.age 
//   // 
//   // console.log(prop.name)
//   console.log(prop.props.name)
//   const name = prop.props.name
//   const age = prop.props.age

//   const bornYear = () => new Date().getFullYear() - age

//   return (
//     <div>
//       <p>
//         Hello {name}, you are {age} years old
//       </p>
//       <p>So you were probably born in {bornYear()}</p>
//     </div>
//   )
// }

// const App = () => {
//   const details = {
//    name: 'Peter',
//    age: 10,
//   }

//   return (
//     <div>
//       <h1>Greetings</h1>
//       {/* <Hello name='Maya' age={26 + 10} /> */}
//       <Hello props={details} />
//     </div>
//   )
// }



// const App = (props) => {
//   const {counter} = props
//   return (
//     <div>{counter}</div>
//   )
// }






import { useState } from 'react'

const App = () => {

//   const [ counter, setCounter ] = useState(0)


//   setTimeout(
//     () => setCounter(counter + 1),
//     1000
//   )

//   console.log('rendering...', counter)

  return (
    // <div>{counter}</div>
    <div></div>
  )
}

export default App







