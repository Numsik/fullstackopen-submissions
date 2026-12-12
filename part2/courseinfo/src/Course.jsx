const Course = ({course}) => {
  
  let parts = course.parts;
  let total = parts.reduce((acc,currentvalue) => {
    return acc + currentvalue.exercises
    
  },0);

return(<>
  <h2>{course.name}</h2>
  {course.parts.map(c => <div key={c.id}>{c.name} {c.exercises}</div>)}

  <p>total of {total} exercise</p>
</>)

}

export default Course;