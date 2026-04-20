const birthdayInput = document.getElementById("birthday");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const message = document.getElementById("message");

let targetDate;

birthdayInput.addEventListener("change", () => {
  targetDate = new Date(birthdayInput.value);
});

function updateCountdown() {
  if (!targetDate) return;

  const now = new Date();

  // Set next birthday (this year or next year)
  let nextBirthday = new Date(
    now.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate()
  );

  if (now > nextBirthday) {
    nextBirthday.setFullYear(now.getFullYear() + 1);
  }

  const diff = nextBirthday - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.innerText = days;
  hoursEl.innerText = hours;
  minutesEl.innerText = minutes;
  secondsEl.innerText = seconds;

  if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
    message.innerText = "🎂 Happy Birthday! 🎉";
  } else {
    message.innerText = "";
  }
}

setInterval(updateCountdown, 1000);