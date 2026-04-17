// app.js

document.addEventListener('DOMContentLoaded', function() {
    const sitTimer = document.getElementById('sit-timer');
    const stretchAlert = document.getElementById('stretch-alert');
    const resetButton = document.getElementById('reset-button');
    let timeLeft = 45 * 60; // Default threshold in seconds (45 minutes)
    let timerInterval;

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                showStretchAlert();
                resetTimer();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        sitTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function showStretchAlert() {
        stretchAlert.setAttribute('aria-live', 'assertive');
        stretchAlert.style.display = 'block';
    }

    function resetTimer() {
        timeLeft = 45 * 60; // Reset to default threshold
        updateTimerDisplay();
        stretchAlert.style.display = 'none';
        clearInterval(timerInterval);
    }

    sitTimer.textContent = `00:45`;
    resetButton.addEventListener('click', resetTimer);

    startTimer();

    stretchAlert.setAttribute('role', 'alert');
    stretchAlert.setAttribute('aria-label', 'Stretch alert. Please take a break.');
});
