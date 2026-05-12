# Weather Activity Backend

This is the first backend version for the weather-based activity app.

## Run the backend

```bash
npm.cmd start
```

The API runs on:

```txt
http://localhost:4000
```

## Endpoints

```txt
GET /health
GET /activities
GET /weather?city=Copenhagen
GET /recommendations?profileId=demo
POST /recommendations
```

## Example POST body

```json
{
  "name": "Zalwa",
  "city": "Copenhagen",
  "interests": ["nature", "health", "relaxation"],
  "preferredSocialMode": "alone",
  "availableMinutes": 45,
  "goalToday": "disconnect"
}
```

## What this backend does

- Stores sample activities.
- Stores a demo user profile.
- Uses mock weather data for now.
- Scores activities based on weather, interests, goal, time, and social preference.
- Returns the best recommendations for the frontend.

Later, the mock weather service can be replaced with a real weather API.
