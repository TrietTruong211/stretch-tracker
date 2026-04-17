document.addEventListener('DOMContentLoaded', () => {
    const stretchGoalInput = document.getElementById('stretch-goal-input');
    const stretchGoalDisplay = document.getElementById('stretch-goal-display');
    const progressBar = document.getElementById('progress-bar');
    const progressCount = document.getElementById('progress-count');
    const alertButton = document.getElementById('alert-button');

    // Initialize variables
    let stretchGoal = localStorage.getItem('stretchGoal') || 8;
    let stretchCount = parseInt(localStorage.getItem('stretchCount')) || 0;

    // Set initial display values
    stretchGoalDisplay.textContent = `Stretch Goal: ${stretchGoal}`;
    progressCount.textContent = `Progress: ${stretchCount}/${stretchGoal}`;

    // Update progress bar
    progressBar.style.width = `${(stretchCount / stretchGoal) * 100}%`;

    // Function to save stretch goal and count to localStorage
    function saveSettings() {
        localStorage.setItem('stretchGoal', stretchGoal);
        localStorage.setItem('stretchCount', stretchCount);
    }

    // Event listener for stretch goal input change
    stretchGoalInput.addEventListener('change', (e) => {
        stretchGoal = parseInt(e.target.value) || 8;
        stretchGoalDisplay.textContent = `Stretch Goal: ${stretchGoal}`;
        saveSettings();
    });

    // Function to show stretch alert and increment count
    function showStretchAlert() {
        if (stretchCount < stretchGoal) {
            stretchCount++;
            progressCount.textContent = `Progress: ${stretchCount}/${stretchGoal}`;
            progressBar.style.width = `${(stretchCount / stretchGoal) * 100}%`;
            saveSettings();
            alert('Time for a stretch break!');
        } else {
            alert('Your daily stretch goal has been achieved!');
        }
    }

    // Event listener for alert button
    alertButton.addEventListener('click', showStretchAlert);

    // Check if it's time to show the stretch alert based on the current hour
    const currentHour = new Date().getHours();
    if (currentHour % 2 === 0) { // Show alert every other hour
        setTimeout(showStretchAlert, Math.random() * 3600000); // Random delay between 0 and 1 hour
    }
});
