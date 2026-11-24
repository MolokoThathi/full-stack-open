const Header = (props) => {
  return (
  <div>
    <h1>{props.course.name}</h1>
  </div>
  )
}

const Part = (props) => {
  return (
    <div>
      <p>{props.part.name} {props.part.exercises}</p>
    </div>
  )
}

const Content = (props) => {
  return (
    <>
      <Part part={props.info.parts[0]}/>
      <Part part={props.info.parts[1]}/>
      <Part part={props.info.parts[2]}/>
    </>
  )
}

const Total = (props) => {
  return (
  <div>
    <p>Number of exercises {props.sum.parts[0].exercises + props.sum.parts[1].exercises + props.sum.parts[2].exercises}</p>
  </div>
  )
}


const App = () => {
 
    const course = {
      name: 'Half Stack application development',
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10
        },
        {
          name: 'Using props to pass data',
          exercises: 7
        },
        {
          name: 'State of a component',
          exercises: 14
        }
      ]
  }


  return (
    <>
      {/* <Header course={course}/>
      <Content part1={part1} part2={part2} part3={part3} />
      <Total part1={part1} part2={part2} part3={part3} />  */}
      <Header course={course}/>
      <Content info={course} />
      <Total sum={course} />  
    </>
  )
}

export default App