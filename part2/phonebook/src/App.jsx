import { useEffect, useState } from 'react'
import axios from 'axios'

const Filter = (props) => {
  
  return(
    <>
    <div>
      filter shown with: <input value={props.search} onChange={props.handleSearch} />
    </div>
    </>
  )
}

const PersonForm = (props) => {
  return (
    <form onSubmit={props.onSubmit}>
      <div>
        name: <input value={props.newName} onChange={props.handleNameChange} />
      </div>
      <div>
        number: <input value={props.newNumber} onChange={props.handleNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Persons = (props) => {
  return (
    <>
    {props.persons.map(person => (
        <div key={person.name}>{person.name} {person.number}</div>
    ))}
    </>
  )
}
const App = () => {
  const [persons, setPersons] = useState([]) 
  useEffect(() => {
    console.log("effect");
    axios.get("http://localhost:3001/persons").then(response =>{
      console.log("promise fullfilled")
      setPersons(response.data)
      
    })
  },[])

  const addPerson = (event) => {
    event.preventDefault();
    const personObject = {
      "name": newName,
      "number": newNumber,
    }

    axios.post('http://localhost:3001/persons',personObject).then(response => {
      
    })
  }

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
  }
  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={search} handleSearch={handleSearch} />
      <h3>Add a new</h3>
      <PersonForm
        onSubmit={sendIt}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <h3>Numbers</h3>
      <Persons persons={personsToShow} />
    </div>
  )
}

export default App