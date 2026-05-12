const weatherByCity = {
  copenhagen: {
    city: "Copenhagen",
    temperatureC: 14,
    weatherType: "cloudy",
    windKph: 18,
    summary: "Overskyet, men fint til rolige udendoersaktiviteter."
  },
  aarhus: {
    city: "Aarhus",
    temperatureC: 11,
    weatherType: "rain",
    windKph: 22,
    summary: "Regnvejr, saa indendoersaktiviteter passer bedst."
  },
  odense: {
    city: "Odense",
    temperatureC: 17,
    weatherType: "clear",
    windKph: 10,
    summary: "Klart og mildt vejr, godt til at komme ud."
  }
};

export function getWeatherForCity(city = "Copenhagen") {
  const key = city.trim().toLowerCase();

  return weatherByCity[key] ?? {
    city,
    temperatureC: 13,
    weatherType: "cloudy",
    windKph: 15,
    summary: "Standard vejrdata indtil en rigtig weather API bliver tilfoejet."
  };
}
