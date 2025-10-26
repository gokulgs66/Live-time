let timing = document.getElementById("time");
      function clock() {
        let livetime = new Date();
        let hours = livetime.getHours().toString().padStart(2, 0);
        let minutes = livetime.getMinutes().toString().padStart(2, 0);
        let seconds = livetime.getSeconds().toString().padStart(2, 0);
        let fulltime = `${hours}:${minutes}:${seconds} PM `;
        timing.textContent = fulltime;
      }
      clock();
      setInterval(clock, 1000);