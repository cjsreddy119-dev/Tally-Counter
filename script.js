let count = 0;
    const countEl = document.getElementById("count");

    function updateDisplay() {
      countEl.textContent = count;
    }

    function increment() {
      count++;
      updateDisplay();
    }

    function decrement() {
      count--;
      updateDisplay();
    }

    function resetCounter() {
      count = 0;
      updateDisplay();
    }