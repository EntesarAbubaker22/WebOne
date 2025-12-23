console.log("Travel Website Loaded Successfully!");

document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".card-slider");
  const cards = document.querySelectorAll(".card");

  if (!slider || cards.length === 0) return;

  let index = 0;
  let intervalId = null;
  const intervalTime = 3500;

  function showCard(i) {
    cards.forEach((c) => c.classList.remove("active"));
    cards[i].classList.add("active");
  }

  function startAutoPlay() {
    stopAutoPlay();
    intervalId = setInterval(() => {
      showCard(index);
      index = (index + 1) % cards.length;
    }, intervalTime);
  }

  function stopAutoPlay() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
  }

  showCard(index);
  index = (index + 1) % cards.length;
  startAutoPlay();

  // Hover mode (اختياري)
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      stopAutoPlay();
      slider.classList.add("hover-mode");
      cards.forEach((c) => c.classList.remove("hovered"));
      card.classList.add("hovered");
    });

    card.addEventListener("mouseleave", () => {
      slider.classList.remove("hover-mode");
      card.classList.remove("hovered");
      startAutoPlay();
    });
  });
});
