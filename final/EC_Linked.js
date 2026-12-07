    // --- Digital Clock ---
    function updateClock() {
      const now = new Date();
      const clockElement = document.getElementById('digital-clock');
      clockElement.textContent = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // --- Bouncing Green Ball ---
    const ball = document.getElementById('bouncing-ball');
    let posX = 50;
    let posY = window.innerHeight * 0.75;
    let velocityX = 3;
    let velocityY = 2.5;

    function animateBall() {
      const ballSize = ball.offsetWidth;
      const maxX = window.innerWidth - ballSize;
      const minY = window.innerHeight / 2;
      const maxY = window.innerHeight - ballSize;

      posX += velocityX;
      posY += velocityY;

      if (posX <= 0) {
        posX = 0;
        velocityX *= -1;
      } else if (posX >= maxX) {
        posX = maxX;
        velocityX *= -1;
      }

      if (posY <= minY) {
        posY = minY;
        velocityY *= -1;
      } else if (posY >= maxY) {
        posY = maxY;
        velocityY *= -1;
      }

      ball.style.transform = `translate(${posX}px, ${posY}px)`;
      requestAnimationFrame(animateBall);
    }

    requestAnimationFrame(animateBall);