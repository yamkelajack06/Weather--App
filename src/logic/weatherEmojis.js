export const getWeatherEmoji = (icon, conditions) => {
  const iconMap = {
    'clear-day': '☀️',
    'clear-night': '🌙',
    'partly-cloudy-day': '⛅',
    'partly-cloudy-night': '☁️',
    'cloudy': '☁️',
    'fog': '🌫️',
    'wind': '💨',
    'rain': '🌧️',
    'snow': '❄️',
    'snow-showers-day': '🌨️',
    'snow-showers-night': '🌨️',
    'thunder-rain': '⛈️',
    'thunder-showers-day': '⛈️',
    'thunder-showers-night': '⛈️',
    'showers-day': '🌦️',
    'showers-night': '🌧️',
    'hail': '🧊',
    'tornado': '🌪️'
  };

  if (icon && iconMap[icon]) {
    return iconMap[icon];
  }

  if (conditions) {
    const conditionLower = conditions.toLowerCase();
    
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return '☀️';
    }
    
    if (conditionLower.includes('partly') && conditionLower.includes('cloud')) {
      return '⛅';
    }
    
    if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
      return '☁️';
    }
    
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle') || conditionLower.includes('shower')) {
      if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
        return '⛈️';
      }
      return '🌧️';
    }
    
    if (conditionLower.includes('snow') || conditionLower.includes('blizzard')) {
      return '❄️';
    }
    
    if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
      return '⛈️';
    }
    
    if (conditionLower.includes('fog') || conditionLower.includes('mist') || conditionLower.includes('haze')) {
      return '🌫️';
    }
    
    if (conditionLower.includes('wind')) {
      return '💨';
    }
    
    if (conditionLower.includes('hail')) {
      return '🧊';
    }
    
    if (conditionLower.includes('tornado')) {
      return '🌪️';
    }
  }

  return '🌤️';
};