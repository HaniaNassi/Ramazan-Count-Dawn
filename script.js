 const ramzanStart = new Date("February 17, 2026 00:00:00").getTime();

    function animateFlip(id, newValue) {
      const el = document.getElementById(id);
      if (el.innerText != newValue) {
        el.classList.remove("flip");
        void el.offsetWidth; // reflow for restart animation
        el.classList.add("flip");
        el.innerText = newValue;
      }
    }

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = ramzanStart - now;

      if (distance < 0) {
        document.querySelector(".timer").innerHTML = "<h2>🌙 Ramzan Mubarak! 🌙</h2>";
        return;
      }

      const months = Math.floor(distance / (1000 * 60 * 60 * 24 * 30));
      const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      animateFlip("months", months);
      animateFlip("days", days);
      animateFlip("hours", hours);
      animateFlip("minutes", minutes);
      animateFlip("seconds", seconds);
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();