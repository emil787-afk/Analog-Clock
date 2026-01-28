function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourHand = document.getElementById('hour-hand');
    const minuteHand = document.getElementById('minute-hand');
    const secondHand = document.getElementById('second-hand');

    // Calculate degrees
    const secondDeg = (seconds / 60) * 360;
    const minuteDeg = ((minutes / 60) * 360) + ((seconds / 60) * 6);
    const hourDeg = ((hours / 12) * 360) + ((minutes / 60) * 30);

    // Apply rotations
    // Note: We need to account for the initial position.
    // In CSS, hands are pointing UP (bottom: 50%, left: 50%) but strictly normally hands start at 12 o'clock which is 90deg offset in some CSS circles, 
    // but here we used transform-origin bottom, so 0deg is pointing up (12 o'clock).
    // So simple rotation should work directly.

    if (secondHand) secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
    if (minuteHand) minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
    if (hourHand) hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
}

// Generate markers
function createMarkers() {
    const clock = document.querySelector('.clock');
    const radius = 135; // Adjust based on clock size

    for (let i = 1; i <= 12; i++) {
        const marker = document.createElement('div');
        marker.classList.add('marker');
        marker.innerText = i;

        // standard circle equation
        // angle in radians. -90deg so 12 is at top (0 is typically right in trig)
        // actually, let's just use rotation from center?
        // or easier: rotate the container or use trigonometry directly for x, y.
        // x = r * cos(angle), y = r * sin(angle)
        // 0 degrees is 3 o'clock in standard math
        // i * 30 degrees. 1 = 30deg (1 o'clock). 
        // angle = (i * 30) - 90 (to start 12 at top)

        const angle = (i * 30) - 90;
        const radian = angle * (Math.PI / 180);

        const x = radius * Math.cos(radian);
        const y = radius * Math.sin(radian);

        // Center of clock is 0,0 relative if we offset. 
        // Clock is 350x350. Center is 175, 175.
        // We want css left/top.
        // marker width/height is 30px. center of marker is 15,15.

        marker.style.left = `${175 + x - 15}px`;
        marker.style.top = `${175 + y - 15}px`;

        clock.appendChild(marker);
    }
}

// Update every second
setInterval(updateClock, 1000);

// Initialize immediately
createMarkers();
updateClock();
