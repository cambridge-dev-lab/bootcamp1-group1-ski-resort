const DB_URL = "https://bootcamp-ski-resort-default-rtdb.firebaseio.com"

/*
const RESORTS = [
  { name: "Wachusett Mountain", lat: 42.5034, lng: -71.8864 },
  { name: "Loon Mountain", lat: 44.036, lng: -71.6214 },
  { name: "Killington", lat: 43.6045, lng: -72.8201 },
];

const SEED_REVIEWS = [
  { resort: "Loon Mountain", author: "Maria", sport: "Snowboarder", rating: 5, slope: "Walking Boss", lift: "Kancamagus 8", content: "There were no loons but the snow was great." },
  { resort: "Wachusett Mountain", author: "Sam", sport: "Skier", rating: 3, slope: "Smith Walton", lift: "Polar Express", content: "Cafeteria pizza is fine, long lines on weekends" },
  { resort: "Killington", author: "Lee", sport: "Skier", rating: 4, slope: "Superstar", lift: "Superstar Express Quad", content: "Waffle cabin halfway down — worth the stop" },
  { resort: "Killington", author: "Ana", sport: "Snowboarder", rating: 5, slope: "Great Eastern", lift: "Skyeship Gondola", content: "Bring your own — the base lodge gets packed at noon" },
];
*/

async function errorCheck(query, opts) {
  const res = await fetch(`${DB_URL}${query}`, opts);

  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`)
  }

  return res
}

async function loadResorts() {
  const res = await errorCheck("/resorts.json");
  const data = await res.json();

  return data ? Object.values(data) : [];
}

async function loadReviews() {
  const res = await errorCheck("/reviews.json");
  const data = await res.json();

  return data ? Object.values(data) : [];
}

async function saveReview(review) {
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  };

  await errorCheck("/reviews.json", options);
}

