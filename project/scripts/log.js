const LOG_KEY = "hr-log";
const form = document.querySelector("#log-form");
const historyBody = document.querySelector("#history");

function loadEntries() {
  return JSON.parse(localStorage.getItem(LOG_KEY)) || [];
}

function saveEntry() {
  const entries = loadEntries();
  entries.push({
    station: document.querySelector("#station").value,
    time: `${document.querySelector("#minutes").value}:${document.querySelector("#seconds").value.padStart(2, "0")}`,
    date: document.querySelector("#date").value,
    effort: document.querySelector("input[name='effort']:checked").value
  });
  localStorage.setItem(LOG_KEY, JSON.stringify(entries));
}

function displayHistory() {
  const entries = loadEntries();

  if (entries.length === 0) {
    historyBody.innerHTML = `<tr><td colspan="4">Your saved times will appear here.</td></tr>`;
  } else {
    historyBody.innerHTML = entries
      .map((entry) => `
        <tr>
          <td>${entry.date}</td>
          <td>${entry.station}</td>
          <td>${entry.time}</td>
          <td>${entry.effort}</td>
        </tr>`)
      .join("");
  }
}

form.addEventListener("submit", saveEntry);

displayHistory();
