const reviewCard = document.querySelector(".review-card");
const reviewCardTitle = document.querySelector(".review-card__title");
const reviewCardReview = document.getElementById("review-card__review-box")
const reviewCardCloseBtn = document.querySelector(".review-card__close");

let resorts = [];
let reviews = [];

const map = L.map("map").setView([43.9, -71.9], 7);
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Tiles © Esri — Esri, DeLorme, NAVTEQ",
}).addTo(map);

const resortLayer = L.layerGroup().addTo(map);
const smileyLayer = L.layerGroup();
const mapOverlays = {
  "Resorts": resortLayer,
  "Smiley": smileyLayer,
};

resortLayer.clearLayers();

function createElement(tag, classNames, textContent) {
  const elem = document.createElement(tag);

  if (Array.isArray(classNames)) {
    for (const className of classNames) {
      elem.classList.add(className);
    }
  } else if (typeof classNames === "string") {
    elem.classList.add(classNames);
  }

  if (textContent) {
    elem.textContent = textContent;
  }

  return elem;
}

function getResortReviewByName(reviews, resortName) {
  const allReviews = [];
  for (const review of reviews) {
    if (review.resort === resortName) {
      allReviews.push(review);
    }
  }
  return allReviews;
}





function renderReviewContent(reviews) {
  reviewCardReview.replaceChildren();
  reviewCardTitle.textContent = reviews[0].resort;
  const item = createElement("div", "review");

  for (x in reviews) {
    item.append(
      createElement("span", ["review__span", "review__author"], `Author: ${reviews[x].author}`),
      createElement("span", ["review__span", "review__rating"], `Rating: ${reviews[x].rating}`),
      createElement("span", ["review__span", "review__slope"], `Slope: ${reviews[x].slope}`),
      createElement("span", ["review__span", "review__body"], `Review: ${reviews[x].body}`),
      createElement("br")
    );
  };

  reviewCardReview.append(item);
}

function handleResortClick(resortName) {
  reviewCard.classList.add("review-card--visible");
  const resort = getResortReviewByName(SEED_REVIEWS, resortName);
  renderReviewContent(resort);
}

function handleReviewClose() {
  reviewCard.classList.remove("review-card--visible");
}


function drawMarkers() {
  for (const resort of resorts) {
    L.marker([resort.lat, resort.lng])
      .addTo(resortLayer)
      .bindPopup(resort.name)
      .on("click", () => {
        reviewCard.classList
          .add("review-card--visible")
        handleResortClick(resort.name);
      });
  }
}

async function initialLoad() {
  try {
    resorts = await loadResorts();
    reviews = await loadReviews();
  } catch (err) {
    console.log(err)
    ERROR_DISPLAY.innerHTML = ERROR_MESSAGE
  }
  drawMarkers();
}

initialLoad()


reviewCardCloseBtn.onclick = handleReviewClose;
map.on("click", handleReviewClose);


