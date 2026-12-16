import { useEffect, useState } from 'react'
import personService from './services/persons'
import Notification from './components/Notification'
import './styles.css'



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
        <div key={person.name}>
          <p>{person.name} {person.number}</p>
           <button onClick={() => props.deletePerson(person.id)}>Delete</button>
          </div>
       
    ))}

    </>
  )
}
const App = () => {
  const [persons, setPersons] = useState([]) 
  const [Message, setMessage] = useState(null)
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')

  //tohle vezme vsechny data a hodi je to primi do toho obejktu 

  useEffect(() => {
    personService.getAll().then(initialPersons => {
      setPersons(initialPersons)
    })
  },[])


  const addPerson = (event) => {
    event.preventDefault();
    const personObject = {
      "name": newName,
      "number": newNumber,
    }
    let samename = false
    let personId;

    
    
    for(let i = 0; i < persons.length; i++){
      if(persons[i].name === personObject.name){
        personId = persons[i].id
        samename = true;
      }
    }
    if(samename){
      const odpoved = window.confirm(`${personObject.name} is already added to phonebook, replace the old number?`)
      if(odpoved){
        const person = persons.find(n => n.id === personId)
        const changedPerson = {...person,"number": newNumber}
       
        personService.update(personId,changedPerson).then(returnedPerson => {
          setPersons(persons.map(person => person.id === personId ? returnedPerson : person))
          const personMessage = personObject.name
          const personNumber = personObject.number
          setNewName("")
          setNewNumber("")
          setMessage(`Changed number for ${personMessage} to ${personNumber}`)
          setTimeout(() => {
            setMessage(null)
          },3000)
        }).catch(error => {
          setMessage(`Changed number for ${personObject.name} ${error}`)
          setTimeout(() => {
            setMessage(null)
          },3000)
        })
        
        
      }
    }
    if(!samename){
      personService.create(personObject).then(returnedPerson => {
        const personMessage = personObject.name
        setPersons(persons.concat(returnedPerson))
        setNewName("")
        setNewNumber("")
        setMessage(`Added ${personMessage}`)
        setTimeout(() => {
          setMessage(null)
        },3000)

      })
      
    }
  }

  const deletePerson = (id) => {
    const deleteP = window.confirm("Are you sure")
    if(deleteP){
      personService.remove(id).then(() => {
      setPersons(persons.filter(n => n.id !== id))
      })
    }

  }

  const personsToShow = persons.filter((person) => person.name.toLowerCase().includes(search.toLowerCase()))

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
      <Notification message={Message}/>
      <Filter search={search} handleSearch={handleSearch} />
      <h3>Add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <h3>Numbers</h3>
      <Persons persons={personsToShow} deletePerson={deletePerson}/>
    </div>
  )
}

export default App