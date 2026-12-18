import { useEffect, useState } from "react";
import axios from "axios";

const ShowCountry = (props) => {
  return (
    <>
      {props.name}
      {props.capital}
      {props.area}
      {props.languages}
      <img src={props.flags}/>
    </>
  );
};

function App() {
  const [countries, setCountries] = useState([]);
  const [showCountry, setShowcountry] = useState("");

  const [InfoCountry, setSendInfo] = useState([]);
  console.log(InfoCountry)
  console.log(InfoCountry.name.common)
  //console.log(InfoCountry.common.name)
  //console.log(InfoCountry.capital)
  //console.log(InfoCountry.area)
  //console.log(InfoCountry.flags)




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
          <div key={country.cioc}>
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
            <div key={country.cioc}>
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
        <ShowCountry name={InfoCountry.name.common} capital={InfoCountry.capital} area={InfoCountry.area} flags={InfoCountry.flags}/>
    </>
  );
}

export default App;
