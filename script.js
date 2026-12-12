    // Countdown to a fixed launch date (change it below)
    const LAUNCH = new Date();
    LAUNCH.setDate(LAUNCH.getDate() + 30);
    LAUNCH.setHours(0, 0, 0, 0);

    const pad = n => String(n).padStart(2, "0");
    function tick() {
      let diff = Math.max(0, LAUNCH - Date.now());
      const d = Math.floor(diff / 86400000); diff %= 86400000;
      const h = Math.floor(diff / 3600000); diff %= 3600000;
      const m = Math.floor(diff / 60000); diff %= 60000;
      const s = Math.floor(diff / 1000);
      document.getElementById("d").textContent = pad(d);
      document.getElementById("h").textContent = pad(h);
      document.getElementById("m").textContent = pad(m);
      document.getElementById("s").textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);

    // Floating particles
    const pw = document.getElementById("particles");
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("span");
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = (8 + Math.random() * 10) + "s";
      p.style.animationDelay = (Math.random() * 8) + "s";
      p.style.width = p.style.height = (3 + Math.random() * 6) + "px";
      pw.appendChild(p);
    }

    // Email form
    document.getElementById("form").addEventListener("submit", e => {
      e.preventDefault();
      const input = document.getElementById("email");
      const msg = document.getElementById("msg");
      if (!input.value.includes("@")) {
        msg.style.color = "#f87171";
        msg.textContent = "Please enter a valid email.";
        return;
      }
      msg.style.color = "#34d399";
      msg.textContent = "Thanks! We'll let you know.";
      input.value = "";
    });
  
