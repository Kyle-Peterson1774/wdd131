const stations = [
  {
    order: 1,
    name: "SkiErg",
    type: "cardio",
    work: "1,000 meters",
    tip: "Drive with your hips and lats, not just your arms. Start controlled; the first station sets the tone for the whole race.",
    image: "images/skierg.webp",
    alt: "Athlete pulling the handles of a SkiErg machine"
  },
  {
    order: 2,
    name: "Sled Push",
    type: "strength",
    work: "50 meters",
    tip: "Keep your arms locked, your body low, and take short, fast steps. Never let the sled come to a full stop.",
    image: "images/sled-push.webp",
    alt: "Athlete leaning into a loaded sled and pushing it forward"
  },
  {
    order: 3,
    name: "Sled Pull",
    type: "strength",
    work: "50 meters",
    tip: "Sit back into your legs and pull hand over hand. Stay inside the lane box, and keep the rope tidy so it doesn't tangle.",
    image: "images/sled-pull.webp",
    alt: "Athlete pulling a rope attached to a weighted sled"
  },
  {
    order: 4,
    name: "Burpee Broad Jumps",
    type: "cardio",
    work: "80 meters",
    tip: "Find a steady rhythm you can hold from start to finish. Step back out of the burpee instead of jumping to save your legs.",
    image: "images/burpee-broad-jump.webp",
    alt: "Athlete jumping forward from a burpee on a race floor"
  },
  {
    order: 5,
    name: "Rowing",
    type: "cardio",
    work: "1,000 meters",
    tip: "Legs, then body, then arms. Use this station to bring your heart rate down a little before the carries.",
    image: "images/rowing.webp",
    alt: "Athlete rowing on an indoor rowing machine"
  },
  {
    order: 6,
    name: "Farmers Carry",
    type: "strength",
    work: "200 meters",
    tip: "Stand tall, brace your core, and walk fast. Grip fails before legs do, so train your grip all season.",
    image: "images/farmers-carry.webp",
    alt: "Athlete walking while carrying a kettlebell in each hand"
  },
  {
    order: 7,
    name: "Sandbag Lunges",
    type: "strength",
    work: "100 meters",
    tip: "Keep the bag high on your shoulders and touch your back knee lightly each rep. Pick a pace you won't need to stop from.",
    image: "images/sandbag-lunges.webp",
    alt: "Athlete lunging forward with a sandbag across the shoulders"
  },
  {
    order: 8,
    name: "Wall Balls",
    type: "cardio",
    work: "100 reps",
    tip: "Break the 100 reps into planned sets, such as 25, 25, 20, 15, 15, and rest briefly between them before you have to.",
    image: "images/wall-balls.webp",
    alt: "Athlete throwing a medicine ball toward a wall target"
  }
];

const cardContainer = document.querySelector("#station-cards");
const filterButtons = document.querySelectorAll("#filters button");

function createCard(station) {
  return `
    <article class="card">
      <img src="${station.image}" alt="${station.alt}" width="400" height="267" loading="lazy">
      <div class="card-body">
        <p class="card-order">Station ${station.order}</p>
        <h2>${station.name}</h2>
        <p class="card-work">${station.work} | ${station.type}</p>
        <p>${station.tip}</p>
      </div>
    </article>`;
}

function displayStations(list) {
  cardContainer.innerHTML = list.map(createCard).join("");
}

function filterStations(type) {
  filterButtons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.type === type);
  });

  if (type === "all") {
    displayStations(stations);
  } else {
    displayStations(stations.filter((station) => station.type === type));
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterStations(button.dataset.type));
});

filterStations("all");
