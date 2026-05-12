export function getRecommendations({ profile, weather, activities }) {
  return activities
    .map((activity) => ({
      ...activity,
      score: scoreActivity(activity, profile, weather),
      reasons: getReasons(activity, profile, weather)
    }))
    .filter((activity) => activity.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

function scoreActivity(activity, profile, weather) {
  let score = 0;

  if (activity.weatherTypes.includes(weather.weatherType)) {
    score += 3;
  } else if (activity.locationType === "indoor") {
    score += 1;
  } else {
    score -= 3;
  }

  if (
    activity.minTemperature !== null &&
    weather.temperatureC < activity.minTemperature
  ) {
    score -= 3;
  }

  const matchingInterests = activity.interests.filter((interest) =>
    profile.interests.includes(interest)
  );
  score += matchingInterests.length * 2;

  if (activity.goals.includes(profile.goalToday)) {
    score += 3;
  }

  if (activity.social.includes(profile.preferredSocialMode)) {
    score += 2;
  }

  if (activity.durationMinutes <= profile.availableMinutes) {
    score += 2;
  } else {
    score -= 2;
  }

  return score;
}

function getReasons(activity, profile, weather) {
  const reasons = [];

  if (activity.weatherTypes.includes(weather.weatherType)) {
    reasons.push("Passer til dagens vejr");
  }

  if (activity.goals.includes(profile.goalToday)) {
    reasons.push("Matcher dit maal for dagen");
  }

  const hasInterestMatch = activity.interests.some((interest) =>
    profile.interests.includes(interest)
  );

  if (hasInterestMatch) {
    reasons.push("Matcher dine interesser");
  }

  if (activity.social.includes(profile.preferredSocialMode)) {
    reasons.push("Passer til om du vil vaere alene eller sammen med andre");
  }

  return reasons;
}
