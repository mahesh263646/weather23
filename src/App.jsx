import { useState , useEffect } from "react"
import { WiCloud, WiDaySunny, WiRain } from "react-icons/wi";
function App()
{
  const API_KEY = "231481ddacedcf9c7124eeb25939d623";
  const [search,setSearch] = useState("");
  const [display,setDisplay]=useState("");
  const [weather,setWeather]= useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  function onsearch(e)
  {
    setSearch(e.target.value);
  }
  function ondisplay(){
    setDisplay(search);
    setSearch("");

  }
    useEffect (() => {
      if(!display)return;
      setLoading(true);
      setError("");
      setWeather(null);
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${display}&appid=${API_KEY}&units=metric`)
    .then(res => res.json())
    .then(data =>{setWeather(data);
            setLoading(false);
    })
    .catch((err)=>{
        setError(err.message);
        setLoading(false)});
  },[display]);
  const icondisplay = () =>
  {
    if(!weather) return null;
    const condition = weather.weather[0].main;
    if (condition ==="Clear")
    {
      return <WiDaySunny size={60} color ="orange" />
    }
        if (condition ==="Clouds")
    {
      return <WiCloud size={60} color ="gray" />
    }
     if (condition ==="Rain")
    {
      return <WiRain size={60} color ="blue" />
    }
    return <WiCloud size = {60} />
  
  };
  
  return(
    <div style={{ textAlign:"center"}} >
      <h1><WiCloud size={50} color="skyblue"/>WEATHER APP</h1>
        <input 
        type = "text"
        placeholder = "search"
        value = {search}
        onChange={onsearch}
        />

        <button onClick ={ondisplay}>search</button>
        {loading && <p> Loading...</p>}
        {error && <p>{error}</p>}
        {weather && (
          <div>
            <h2>{weather.name}</h2>
            {icondisplay()}
            <p>Temperature : {weather.main.temp}C</p>
            <p>Humidity : {weather.main.humidity}%</p>
            <p>Description :{weather.weather[0].description}</p>
            </div>
        )}
    </div>
  )
}export default App