// Stretch Tracker - Application Logic

document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const timerDisplay = document.getElementById('timer');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const resetBtn = document.getElementById('reset-btn');
    const thresholdInput = document.getElementById('alert-threshold');
    const saveThresholdBtn = document.getElementById('save-threshold');
    const stretchAlert = document.getElementById('stretch-alert');
    const acknowledgeBtn = stretchAlert.querySelector('.toast-button');

    // Timer state
    let timerInterval = null;
    let remainingTime = 45 * 60; // Default 45 minutes in seconds
    let originalThreshold = 45 * 60;
    let isRunning = false;

    // Initialize
    updateTimerDisplay();
    loadThreshold();

    // Event listeners
    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    resetBtn.addEventListener('click', resetTimer);
    saveThresholdBtn.addEventListener('click', saveThreshold);
    acknowledgeBtn.addEventListener('click', closeAlert);

    // Functions

    function updateTimerDisplay() {
        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function startTimer() {
        if (isRunning) return;

        if (remainingTime <= 0) {
            remainingTime = parseFloat(thresholdInput.value) * 60;
        }

        isRunning = true;
        startBtn.disabled = true;
        stopBtn.disabled = false;
        thresholdInput.disabled = true;

        timerInterval = setInterval(() => {
            if (remainingTime > 0) {
                remainingTime--;
                updateTimerDisplay();
            } else {
                triggerAlert();
                stopTimer();
            }
        }, 1000);
    }

    function stopTimer() {
        if (!isRunning) return;
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
        thresholdInput.disabled = false;

        // Save current state for resuming
        localStorage.setItem('stretch-tracker-remaining', remainingTime);
        localStorage.setItem('stretch-tracker-threshold', parseFloat(thresholdInput.value));
    }

    function resetTimer() {
        clearInterval(timerInterval);
        isRunning = false;
        remainingTime = parseFloat(thresholdInput.value) * 60;
        updateTimerDisplay();
        startBtn.disabled = false;
        stopBtn.disabled = true;
        closeAlert();
        timerDisplay.classList.remove('vibrating');
    }

    function triggerAlert() {
        // Trigger vibration API if available
        if (navigator.vibrate) {
            navigator.vibrate([500, 250, 500, 250, 1000]);
        }

        // Add vibration effect to timer
        timerDisplay.classList.add('vibrating');

        // Show toast notification
        stretchAlert.classList.add('show');

        // Auto close after 3 seconds
        setTimeout(() => {
            stretchAlert.classList.remove('show');
        }, 3000);

        // Save alert timestamp
        localStorage.setItem('last-stretch-alert', new Date().toISOString());
    }

    function closeAlert() {
        stretchAlert.classList.remove('show');
        timerDisplay.classList.remove('vibrating');
    }

    function saveThreshold() {
        const thresholdValue = parseFloat(thresholdInput.value);
        if (thresholdValue <= 0 || thresholdValue > 300) {
            alert('Please enter a valid threshold between 1 and 300 minutes');
            return;
        }

        originalThreshold = thresholdValue * 60;
        remainingTime = originalThreshold;

        localStorage.setItem('stretch-tracker-threshold', thresholdValue);
        localStorage.removeItem('stretch-tracker-remaining');

        updateTimerDisplay();
        alert(`Threshold set to ${thresholdValue} minutes`);
    }

    function loadThreshold() {
        const savedThreshold = localStorage.getItem('stretch-tracker-threshold');
        if (savedThreshold) {
            thresholdInput.value = savedThreshold;
        }

        const savedRemaining = localStorage.getItem('stretch-tracker-remaining');
        if (savedRemaining) {
            remainingTime = parseInt(savedRemaining, 10);
        } else {
            remainingTime = parseFloat(thresholdInput.value) * 60;
        }
    }
});
