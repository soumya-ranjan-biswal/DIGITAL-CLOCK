function updateClock() {
  const now = new Date();

  // Time formatting
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  const formattedHours = String(hours).padStart(2, '0');

  const timeString = `${formattedHours}:${minutes}:${seconds} ${ampm}`;

  // Date formatting
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateString = now.toLocaleDateString('en-US', options);

  // DOM Updates
  document.getElementById('time').textContent = timeString;
  document.getElementById('date').textContent = dateString;
}

// Initial call to prevent delay
updateClock();

// Learning: Update the clock every 1 second (1000 ms)
setInterval(updateClock, 1000);