const input = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const luckyBtn = document.getElementById("luckyBtn");
const suggestionsBox = document.getElementById("suggestions");

const suggestions = [
  "Java", "HTML", "CSS", "JavaScript", "React",
  "Node.js", "MongoDB", "Python", "AI", "Machine Learning"
];

// Search function
function performSearch() {
  let query = input.value.trim();

  if (query === "") {
    alert("Please enter something to search!");
    return;
  }

  window.location.href =
    "https://www.google.com/search?q=" + encodeURIComponent(query);
}

// Enter key
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    performSearch();
  }
});

// Button click
searchBtn.addEventListener("click", performSearch);

// Lucky button
luckyBtn.addEventListener("click", function () {
  const sites = [
    "https://www.wikipedia.org",
    "https://www.youtube.com",
    "https://www.github.com",
    "https://www.reddit.com",
    "https://www.netflix.com"
  ];

  const random = sites[Math.floor(Math.random() * sites.length)];
  window.location.href = random;
});

// Suggestions
input.addEventListener("input", () => {
  let value = input.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (value === "") return;

  const filtered = suggestions.filter(item =>
    item.toLowerCase().includes(value)
  );

  filtered.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;

    li.onclick = () => {
      input.value = item;
      suggestionsBox.innerHTML = "";
    };

    suggestionsBox.appendChild(li);
  });
});

// Focus effect
input.addEventListener("focus", () => {
  document.querySelector(".search-box").style.boxShadow =
    "0 0 5px rgba(0,0,0,0.3)";
});

input.addEventListener("blur", () => {
  setTimeout(() => {
    suggestionsBox.innerHTML = "";
  }, 200);

  document.querySelector(".search-box").style.boxShadow = "none";
});