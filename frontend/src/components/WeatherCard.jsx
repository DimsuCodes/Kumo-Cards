import { LuMapPin } from 'react-icons/lu';
import { WiRain, WiDaySunny, WiCloudy, WiSnow, WiNightClear, WiStrongWind } from 'react-icons/wi';
import Kumo from './Kumo.jsx';

const weatherInfo = {
  sun: { Icon: WiDaySunny, label: 'Sunny', tip: 'Study outside today!' },
  cloud: { Icon: WiCloudy, label: 'Cloudy', tip: 'Cozy review weather.' },
  rain: { Icon: WiRain, label: 'Rainy', tip: 'Rainy day = flashcard day.' },
  snow: { Icon: WiSnow, label: 'Snowy', tip: 'Stay warm and study.' },
  wind: { Icon: WiStrongWind, label: 'Windy', tip: 'Hold onto your cards!' },
  night: { Icon: WiNightClear, label: 'Clear night', tip: '5 quick cards, then sleep.' },
};

// Weather + Kumo. EXTRA feature: right now it uses fake data passed in as a prop.
export default function WeatherCard({ weather }) {
  const info = weatherInfo[weather.condition] || weatherInfo.cloud;
  const { Icon } = info;

  return (
    <div className="panel weather">
      <div>
        <p className="muted"><LuMapPin /> {weather.city}</p>
        <div className="weather-temp"><Icon />{weather.temp}°</div>
        <p><strong>{info.label}</strong> · H {weather.high}° L {weather.low}°</p>
        <p className="muted">{info.tip}</p>
      </div>
      {/* Kumo wears an outfit for the weather. At night Kumo is sleepy. */}
      <Kumo mood={weather.condition === 'night' ? 'loading' : weather.condition} size={120} />
    </div>
  );
}
