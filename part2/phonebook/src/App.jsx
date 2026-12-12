import { useState } from 'react'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456'},
    { name: 'Ada Lovelace', number: '39-44-5323523'},
    { name: 'Dan Abramov', number: '12-43-234345'},
    { name: 'Mary Poppendieck', number: '39-23-6423122'}
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')

  const personsToShow = persons.filter((person) => person.name.toLowerCase().includes(search.toLowerCase()))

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
      number: newNumber,
      }
      setPersons(persons.concat(nameObject));
      setNewName("");
      setNewNumber("")
    }


  }

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  }
  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
  const handleSearch = (event) => {
    setSearch(event.target.value)
    console.log(event.target.value)
  }
 
  return (
    <div>
      <h2>Phonebook</h2>
      <div>filter shown with: <input value={search} onChange={handleSearch}/></div>
      <form>
        <h2>Add new</h2>
        <div>
          name: <input value={newName}onChange={handleNameChange}/>
          <div>number: <input input={newNumber} onChange={handleNumberChange} type='number'/></div>
        </div>
        <div>
          <button onClick={sendIt}type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {personsToShow.map(person => <div key={person.number}>{person.name} {person.number}</div>)}

    </div>
    
  )
}

export default App