'use client';

import { fetchWeatherApi } from "openmeteo";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AppContext = createContext<any>(null);

const AppProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {


  const translations = {
    en: {
      todayHighlights: "Today's Highlights",
      currentWeather: "Current Weather",
      weatherTable: "Weather Table",
      alerts: "Alerts",
      maxTemp: "Max Temp",
      minTemp: "Min Temp",
      rainfall: "Rainfall",
      windSpeed: "Wind Speed",
      feelsLike: "Feels Like",
      liveData:"Live Data",
      humidity:"Humidity",
      rain:"Rain",
      wind:"Wind",
      pressure:"Pressure",
      weather:"Weather",
      highTemperatureAlert:"high temperature alert",
      temperatureIsFeelsLike:"temperature is feels like",
      windDirection:"Wind Direction",
      east:"East",
      southeast:"Southeast",
      northeast:"Northeast",
      south:"South",
      north:"North",
      west:"West",
      southwest:"Southwest",
      northwest:"Northwest",
      information:"Information",
      date:"Date",
      next5Days:"Next 5 Days",
      clearSky:"Clear sky",
      mainlyClear:"Mainly clear",
      partlyCloudy:"Partly cloudy",
      overcast:"Overcast",
      fog:"Fog",
      depositingRimeFog:"Depositing rime fog",
      drizzleLight:"Light Drizzle",
      drizzleModerate:"Drizzle: Moderate",
      drizzleDense:"Drizzle: Dense",
      freezingDrizzleLight:"Freezing Drizzle: Light",
      freezingDrizzleDense:"Freezing Drizzle: Dense",
      rainSlight:"Rain: Slight",
      rainModerate:"Rain: Moderate",
      rainHeavy:"Rain: Heavy",
      freezingRainLight:"Freezing Rain: Light",
      freezingRainHeavy:"Freezing Rain: Heavy",
      snowfallSlight:"Snow fall: Slight",
      snowfallModerate:"Snow fall: Moderate",
      snowfallHeavy:"Snow fall: Heavy",
      snowGrains:"Snow grains",
      rainShowersSlight:"Rain showers: Slight",
      rainShowersModerate:"Rain showers: Moderate",
      rainShowersViolent:"Rain showers: Violent",
      snowShowersSlight:"Snow showers slight",
      snowShowersHeavy:"Snow showers heavy",
      thunderstormSlightOrModerate:"Thunderstorm: Slight or moderate",
      thunderstormWithSlightHail:"Thunderstorm with slight hail",
      thunderstormWithHeavyHail:"Thunderstorm with heavy hail"
    },
    ta: {
      todayHighlights: "இன்றைய சிறப்பம்சங்கள்",
      currentWeather: "தற்போதைய வானிலை",
      weatherTable: "வானிலை அட்டவணை",
      alerts: "எச்சரிக்கைகள்",
      maxTemp: "அதிகபட்ச வெப்பநிலை",
      minTemp: "குறைந்தபட்ச வெப்பநிலை",
      rainfall: "மழைப்பொழிவு",
      windSpeed: "காற்றின் வேகம்",
      feelsLike: "உணரும் வெப்பநிலை",
      liveData:"நேரலை தரவு",
      humidity:"ஈரப்பதம்",
      rain:"மழை",
      pressure:"அழுத்தம்",
      weather:"வானிலை",
      wind:"காற்று",
      highTemperatureAlert:"உயர் வெப்பநிலை",
      temperatureIsFeelsLike:"வெப்பநிலை உணரப்படுகிறது",
      windDirection:"காற்றின் திசை",
      east:"கிழக்கு",
      southeast:"தென்கிழக்கு",
      northeast:"வடகிழக்கு",
      south:"தெற்கு",
      north:"வடக்கு",
      west:"மேற்கு",
      southwest:"தென்மேற்கு",
      northwest:"வடமேற்கு",
      information:"விவரங்கள்",
      date:"தேதி",
      next5Days:"அடுத்த 5 நாட்கள்",
      clearSky:"தெளிவான வானம்",
      mainlyClear:"தெளிவான வானம்",
      partlyCloudy:"மேகமூட்டம்",
      overcast:"அடர்த்தியான மேகம்",
      fog:"மூடுபனி",
      depositingRimeFog:"பனி மூடுபனி",
      drizzleLight:"லேசான தூறல்",
      drizzleModerate:"மிதமான தூறல்",
      drizzleDense:"அடர்த்தியான தூறல்",
      freezingDrizzleLight:"உறையும் தூறல்: லேசான",
      freezingDrizzleDense:"உறையும் தூறல்: அடர்த்தியான",
      rainSlight:"மழை: லேசான",
      rainModerate:"மழை: மிதமான",
      rainHeavy:"மழை: கனமான",
      freezingRainLight:"உறையும் மழை: லேசான",
      freezingRainHeavy:"உறையும் மழை: கனமான",
      snowfallSlight:"பனிப்பொழிவு: லேசான",
      snowfallModerate:"பனிப்பொழிவு: மிதமான",
      snowfallHeavy:"பனிப்பொழிவு: கனமான",
      snowGrains:"பனி தானியங்கள்",
      rainShowersSlight:"மழை: லேசான",
      rainShowersModerate:"மழை: மிதமான",
      rainShowersViolent:"மழை: கனமான",
      snowShowersSlight:"பனி: லேசான",
      snowShowersHeavy:"பனி: கனமான",
      thunderstormSlightOrModerate:"இடி: லேசான அல்லது மிதமான",
      thunderstormWithSlightHail:"இடி: லேசான கல்",
      thunderstormWithHeavyHail:"இடி: கனமான கல்"
    },
  }

  const [language,
    setLanguage,] = useState<"en" | "ta">("en");

  const t =
    translations[language];


  const [weatherData, setWeatherData] =
    useState<any>(null);

  const [locationData, setLocationData] =
    useState<any>(null);

  // Wind Direction Tamil
  const getWindDirectionTamil = (
    degree: number
  ) => {

    if (degree >= 45 && degree < 135) {
      return "கிழக்கு";
    }

    if (degree >= 135 && degree < 225) {
      return "தென்கிழக்கு";
    }

    if (degree >= 225 && degree < 315) {
      return "மேற்கு";
    }

    return "வடகிழக்கு";
  };

  const fetchWeatherData = async (
    lat: number,
    lon: number
  ) => {

    try {

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=12.9387&longitude=80.1461&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,is_day,rain,pressure_msl,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,cloud_cover_mean,relative_humidity_2m_max,relative_humidity_2m_min,wind_speed_10m_max,daylight_duration,rain_sum,wind_direction_10m_dominant&timezone=auto`
      );

      const data = await res.json();

      console.log(data,'data');

      // Place Name
      const locationRes = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=12.9416&lon=80.2362`
      );

      const curretLocation =
        await locationRes.json();

      console.log(curretLocation,"location");

      setLocationData(curretLocation);

      // Format Data
      const formattedData = {

        location: curretLocation,

        current: {

          temperature:
            data.current.temperature_2m,

          humidity:
            data.current.relative_humidity_2m,

          feelsLike:
            data.current.apparent_temperature,

          precipitation:
            data.current.precipitation,

          weatherCode:
            data.current.weather_code,

          cloudCover:
            data.current.cloud_cover,

          pressure:
            data.current.surface_pressure,

          windSpeed:
            data.current.wind_speed_10m,

          windDirection:
            getWindDirectionTamil(
              data.current.wind_direction_10m
            ),
        },

        daily: data.daily.time.map(
          (date: string, index: number) => ({

            date,

            rain:
              data.daily.precipitation_sum[
                index
              ],

            maxTemp:
              data.daily.temperature_2m_max[
                index
              ],

            minTemp:
              data.daily.temperature_2m_min[
                index
              ],

            cloudOcta:
              Math.round(
                (
                  data.daily.cloud_cover_mean[
                    index
                  ] / 100
                ) * 8
              ),

            humidity:
              `${data.daily.relative_humidity_2m_max[index]}/${data.daily.relative_humidity_2m_min[index]}`,

            windSpeed:
              data.daily.wind_speed_10m_max[
                index
              ],

            windDirection:
              getWindDirectionTamil(
                data.daily
                  .wind_direction_10m_dominant[
                  index
                ]
              ),

          }))
      };

      setWeatherData(formattedData);


      console.log(formattedData,"all data");

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(
      (position) => {

        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;

        fetchWeatherData(lat, lon);

        // Auto Refresh
        const interval = setInterval(() => {

          fetchWeatherData(lat, lon);

        }, 300000);

        return () => clearInterval(interval);
      }
    );

  }, []);

  return (
    <AppContext.Provider
      value={{
        weatherData,
        locationData,
        setLanguage,
        language,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () =>
  useContext(AppContext);

export default AppProvider;