import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas',number: "24-34-5667-33" }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const sendIt = (event) => {
    event.preventDefault(); //event jen kvuli tomuhle jinak na nic 

    let object = persons
    let samename = false
    for(let i = 0; i < object.length; i ++){
      if(object[i].name == newName){
        samename = true;
        alert(`${newName} is already added to phonebook`)
        setNewName("")
        break
      }
    }
    if(!samename){
      const nameObject = {
      name: newName,
      }
      setPersons(persons.concat(nameObject));
      setNewName("");
    }


  }

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  }
  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
 
  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          name: <input value={newName}onChange={handleNameChange}/>
          <div>number: <input input={newNumber} onChange={handleNumberChange} type='number'/></div>
        </div>
        <div>
          <button onClick={sendIt}type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map(person => <div key={person.number}>{person.name} {person.number}</div>)}

    </div>
    
  )
}

export default App