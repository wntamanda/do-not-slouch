const slider = document.getElementById('intervalSlider');
const label = document.getElementById('intervalValue');
const okBtn = document.getElementById('okBtn');
const resetBtn = document.getElementById('resetBtn');

let reminderInterval;

slider.oninput = () => {
  label.textContent = slider.value;
};

okBtn.onclick = () => {
    if (reminderInterval) clearInterval(reminderInterval);
  
    const mins = parseInt(slider.value, 10);
    const intervalMs = mins * 60 * 1000;
    const confirmation = document.getElementById('confirmationMsg');
  
    confirmation.textContent = "✅ Reminder set!";
    confirmation.style.opacity = 1;
  
    setTimeout(() => {
      confirmation.style.opacity = 0;
    }, 2500);

const messages = [
    "Don't slouch 💺 Straighten up!",
    "👵 Aiyoo sit properly ah!",
    "Your spine called. It's begging for mercy 🦴",
    "Alert! Posture deterioration detected 🚨",
    "Neck pain loading... unless you sit up! 🧍‍♀️",
    "Granny sees you. And she disapproves 👀",
    "You're not a shrimp 🦐, sit straight!",
    "✨ Slouching? I think not.",
    "Reminder: Confidence starts with posture 😌"
  ];
  
  const titles = [
    "Do Not Slouch!",
    "Posture Check 🔍",
    "Granny Reminder 👵",
    "Sit Straight, Queen 👑",
    "Spine Alert!"
  ];

  reminderInterval = setInterval(() => {
    if (Notification.permission === "granted") {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const randomTitle = titles[Math.floor(Math.random() * titles.length)];
  
      new Notification(randomTitle, {
        body: randomMsg,
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          const randomMsg = messages[Math.floor(Math.random() * messages.length)];
          const randomTitle = titles[Math.floor(Math.random() * titles.length)];
  
          new Notification(randomTitle, {
            body: randomMsg,
          });
        }
      });
    }
  }, intervalMs);

  resetBtn.onclick = () => {
    clearInterval(reminderInterval);
  
    const confirmation = document.getElementById('confirmationMsg');
    confirmation.textContent = "🔁 Reminder reset!";
    confirmation.style.opacity = 1;
  
    setTimeout(() => {
      confirmation.style.opacity = 0;
    }, 2500);
  };
  
}