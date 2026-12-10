const params = new URLSearchParams(window.location.search);
const result = document.querySelector("#result");

function showEntry() {
  if (!params.get("station")) {
    result.innerHTML = `<p>No time was submitted. Use the Training Log form to save a station time.</p>`;
    return;
  }

  result.innerHTML = `
    <p class="result-time">${params.get("station")}: ${params.get("minutes")}:${params.get("seconds").padStart(2, "0")}</p>
    <p>${params.get("date")} | ${params.get("effort")}</p>`;
}

showEntry();
