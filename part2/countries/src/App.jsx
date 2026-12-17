import { useEffect, useState } from "react"
import axios from 'axios'


const ShowCountry = (props) => {
  return(<>
  {props.name}
  {props.capital}
  {props.area}
  {props.languages}
  <img src={props.flags} alt={props.alt}/>
  
  </>)
}

function App() {
  const [countries, setCountries] = useState([])
  const [showCountry, setShowcountry] = useState("");

  useEffect(() => {
    axios.get("https://studies.cs.helsinki.fi/restcountries/api/all").then(
      response => {
        setCountries(response.data)
      }
    )
  },[])

  const changeInputCountries = (event) => {
    setShowcountry(event.target.value)
  }

  const countriesToShow = countries.filter((country) => country.name.common.toLowerCase().includes(showCountry.toLowerCase()));

  return (
    <>
    <div>find countries <input onChange={changeInputCountries}/></div>

    {countriesToShow.length > 10 ? <div>to many countries to show</div> : countriesToShow.length !== 1 ? countriesToShow.map((country => <div key={country.cioc}>{country.name.common}<button onClick={() => console.log(country.name.common)}>Show</button></div>)) : ""}
    {countriesToShow.length === 1 ? countriesToShow.map((country) => <div key={country.cioc}>
      <ShowCountry/> 
      <h1>{country.name.common}</h1>
      <p>      
        {country.capital}
        {country.area}
      </p>
      <div>
        {Object.values(country.languages).map((lang) => <p key={lang}>{lang}</p>)}
      </div>
      <img src={country.flags.png} alt={country.flags.alt}></img>
      </div>) : ""}
    </>
  )
}

export default App
