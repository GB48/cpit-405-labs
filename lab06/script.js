const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");
const likeCountEl = document.getElementById("like-count");
const dislikeCountEl = document.getElementById("dislike-count");
const commentInput = document.getElementById("comment-input");
const commentSubmitBtn = document.getElementById("comment-submit");
const commentsList = document.getElementById("comments-list");
const resetBtn = document.getElementById("reset-btn");
const statusMsg = document.getElementById("status-msg");

let likes = 0;
let dislikes = 0;
let comments = [];

function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (const cookie of cookies) {
    const [key, ...rest] = cookie.split("=");
    if (key === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function renderComments() {
  commentsList.innerHTML = "";
  comments.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    commentsList.appendChild(li);
  });
}

function updateUI() {
  likeCountEl.textContent = likes;
  dislikeCountEl.textContent = dislikes;

  const voted = getCookie("voted");
  likeBtn.disabled = Boolean(voted);
  dislikeBtn.disabled = Boolean(voted);

  const commented = getCookie("commented");
  commentInput.disabled = Boolean(commented);
  commentSubmitBtn.disabled = Boolean(commented);

  renderComments();
}

function loadStateFromCookies() {
  const savedLikes = getCookie("likes");
  const savedDislikes = getCookie("dislikes");
  const savedComments = getCookie("comments");

  likes = savedLikes ? parseInt(savedLikes, 10) || 0 : 0;
  dislikes = savedDislikes ? parseInt(savedDislikes, 10) || 0 : 0;

  if (savedComments) {
    try {
      const parsed = JSON.parse(savedComments);
      comments = Array.isArray(parsed) ? parsed : [];
    } catch {
      comments = [];
    }
  } else {
    comments = [];
  }

  updateUI();
}

likeBtn.addEventListener("click", () => {
  if (getCookie("voted")) return;
  likes += 1;
  setCookie("likes", likes);
  setCookie("voted", "like");
  statusMsg.textContent = "Thanks for liking!";
  updateUI();
});

dislikeBtn.addEventListener("click", () => {
  if (getCookie("voted")) return;
  dislikes += 1;
  setCookie("dislikes", dislikes);
  setCookie("voted", "dislike");
  statusMsg.textContent = "Thanks for your feedback!";
  updateUI();
});

commentSubmitBtn.addEventListener("click", () => {
  if (getCookie("commented")) return;
  const text = commentInput.value.trim();
  if (!text) return;

  comments.push(text);
  setCookie("comments", JSON.stringify(comments));
  setCookie("commented", "true");
  commentInput.value = "";
  statusMsg.textContent = "Comment submitted!";
  updateUI();
});

resetBtn.addEventListener("click", () => {
  if (!confirm("Reset your vote and comments?")) return;

  deleteCookie("likes");
  deleteCookie("dislikes");
  deleteCookie("voted");
  deleteCookie("comments");
  deleteCookie("commented");

  likes = 0;
  dislikes = 0;
  comments = [];
  commentInput.value = "";
  statusMsg.textContent = "Your choices and comments have been reset.";
  updateUI();
});

loadStateFromCookies();
