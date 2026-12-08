const ACCESS_KEY = "O-B-iWCCTFk-Am557AXLcc5ZrTti8mzOzvnbmMmgWTg";

const searchInput = document.getElementById("search-input");
const xhrBtn = document.getElementById("xhr-btn");
const fetchPromiseBtn = document.getElementById("fetch-promise-btn");
const fetchAsyncBtn = document.getElementById("fetch-async-btn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

function displayImages(photos) {
  resultsEl.innerHTML = "";
  if (!photos || photos.length === 0) {
    statusEl.textContent = "No images found.";
    return;
  }

  photos.forEach((photo) => {
    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = photo.alt_description || "Unsplash image";
    resultsEl.appendChild(img);
  });
}

function getQuery() {
  return searchInput.value.trim();
}

// 1. XMLHttpRequest (XHR)
function searchWithXHR() {
  const query = getQuery();
  if (!query) return;

  statusEl.textContent = "Searching with XHR...";
  const xhr = new XMLHttpRequest();
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}`;

  xhr.open("GET", url, true);
  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      statusEl.textContent = `Showing results for "${query}" (XHR)`;
      displayImages(data.results);
    } else {
      statusEl.textContent = `Error ${xhr.status}: Check your Unsplash Access Key.`;
    }
  };

  xhr.onerror = function () {
    statusEl.textContent = "Network error while fetching images.";
  };

  xhr.send();
}

// 2. Fetch with Promises
function searchWithFetchPromise() {
  const query = getQuery();
  if (!query) return;

  statusEl.textContent = "Searching with fetch (promises)...";
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}`;

  fetch(url, {
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`
    }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      statusEl.textContent = `Showing results for "${query}" (fetch promises)`;
      displayImages(data.results);
    })
    .catch((err) => {
      statusEl.textContent = `Error: ${err.message}. Check your Unsplash Access Key.`;
    });
}

// 3. Fetch with async/await
async function searchWithFetchAsync() {
  const query = getQuery();
  if (!query) return;

  statusEl.textContent = "Searching with fetch (async/await)...";
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`
      }
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    statusEl.textContent = `Showing results for "${query}" (async/await)`;
    displayImages(data.results);
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}. Check your Unsplash Access Key.`;
  }
}

xhrBtn.addEventListener("click", searchWithXHR);
fetchPromiseBtn.addEventListener("click", searchWithFetchPromise);
fetchAsyncBtn.addEventListener("click", searchWithFetchAsync);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchWithFetchAsync();
  }
});
