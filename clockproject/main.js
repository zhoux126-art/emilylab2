
const clock = document.getElementById("clock");

function updateClock() {
  const now = new Date();

  clock.textContent = now.toLocaleTimeString("en-US", {
    hour12: false
  });
}

updateClock();

setInterval(updateClock, 1000);

