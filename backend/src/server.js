import http from "node:http";
import { URL } from "node:url";
import { activities } from "./data/activities.js";
import { profiles } from "./data/profiles.js";
import { getRecommendations } from "./services/recommendationService.js";
import { getWeatherForCity } from "./services/weatherService.js";
import { notFound, readJsonBody, sendJson } from "./utils/http.js";

const port = process.env.PORT ?? 4000;

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "OPTIONS") {
    sendJson(response, 200, {});
    return;
  }

  if (request.method === "GET" && url.pathname === "/health") {
    sendJson(response, 200, {
      status: "ok",
      message: "Weather activity backend is running"
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/activities") {
    sendJson(response, 200, {
      activities
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/weather") {
    const city = url.searchParams.get("city") ?? "Copenhagen";
    sendJson(response, 200, {
      weather: getWeatherForCity(city)
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/recommendations") {
    const profileId = url.searchParams.get("profileId") ?? "demo";
    const profile = profiles.find((item) => item.id === profileId);

    if (!profile) {
      sendJson(response, 404, {
        error: "Profile not found"
      });
      return;
    }

    const weather = getWeatherForCity(profile.city);
    const recommendations = getRecommendations({
      profile,
      weather,
      activities
    });

    sendJson(response, 200, {
      profile,
      weather,
      recommendations
    });
    return;
  }

  if (request.method === "POST" && url.pathname === "/recommendations") {
    try {
      const profile = await readJsonBody(request);
      const weather = getWeatherForCity(profile.city ?? "Copenhagen");
      const recommendations = getRecommendations({
        profile,
        weather,
        activities
      });

      sendJson(response, 200, {
        profile,
        weather,
        recommendations
      });
    } catch (error) {
      sendJson(response, 400, {
        error: "Invalid JSON body"
      });
    }
    return;
  }

  notFound(response);
});

server.listen(port, () => {
  console.log(`Backend API running on http://localhost:${port}`);
});
