import { useEffect, useState } from "react";
import axios from "axios";

const ShowCountry = (props) => {
  const[weather, setWeather] = useState(null)

  const api_key = import.meta.env.VITE_SOME_KEY;

  //tady pocasi info
  useEffect(() => {
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${props.capital}&appid=${api_key}&units=metric`).then(
    response => {
      setWeather(response.data)
    }
  )
  },[props.capital])

  //tady obrazky


  return (
    <>
    <h2>{props.name}</h2>
    <p>
      {props.capital}<br></br>
      {props.area}
    </p>
    <ul>
      {Object.values(props.languages).map((lang) => (
        <li key={lang}>{lang}</li>
        ))}
    </ul>
      
      <img src={props.flags.png}/>
      
      {weather ? <>
      <h3>Weather in {props.capital}</h3> 
        <p>Temperature: {weather.main.temp} Celcius</p>
        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}/>
        <p>Wind {weather.wind.speed} m/s</p>
      </>: ""}
      
    </>
  );
};

function App() {
  const [countries, setCountries] = useState([]);
  const [showCountry, setShowcountry] = useState("");
  const [InfoCountry, setSendInfo] = useState(null);


  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(response.data);
      });
  }, []);

  const changeInputCountries = (event) => {
    setShowcountry(event.target.value);
  };

  const countriesToShow = countries.filter((country) =>
    country.name.common.toLowerCase().includes(showCountry.toLowerCase()),
  );

  return (
    <>
      <div>
        find countries <input onChange={changeInputCountries} />
      </div>

      {countriesToShow.length > 10 ? (
        <div>to many countries to show</div>
      ) : countriesToShow.length !== 1 ? (
        countriesToShow.map((country) => (
          <div key={country.cca3}>
            {country.name.common}
            <button onClick={() => setSendInfo(country)}>
              Show
            </button>
          </div>
        ))
      ) : (
        ""
      )}
      {countriesToShow.length === 1
        ? countriesToShow.map((country) => (
            <div key={country.cca3}>
              <h1>{country.name.common}</h1>
              <p>
                {country.capital}
                {country.area}
              </p>
              <div>
                {Object.values(country.languages).map((lang) => (
                  <p key={lang}>{lang}</p>
                ))}
              </div>
              <img src={country.flags.png} alt={country.flags.alt}></img>
            </div>
          ))
        : ""}
        {InfoCountry  ?  <ShowCountry name={InfoCountry.name.common}languages={InfoCountry.languages} capital={InfoCountry.capital} area={InfoCountry.area} flags={InfoCountry.flags} /> : ""}
        
    </>
  );
}

export default App;
