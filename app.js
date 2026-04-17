document.addEventListener('DOMContentLoaded', function() {
    const goalCount = document.getElementById('goal-count');
    const breakCounter = document.getElementById('break-counter');
    const celebrationEffect = document.getElementById('celebration-effect');

    let breaks = 0;
    const dailyGoal = 10; // Example daily goal

    breakCounter.textContent = breaks;

    function checkDailyGoal() {
        if (breaks >= dailyGoal) {
            showCelebration();
            resetsDailyGoalCount();
        }
    }

    function showCelebration() {
        celebrationEffect.style.display = 'block';
        celebrationEffect.setAttribute('aria-live', 'polite');
        setTimeout(() => {
            celebrationEffect.style.display = 'none';
            celebrationEffect.removeAttribute('aria-live');
        }, 3000); // 3 seconds
    }

    function resetsDailyGoalCount() {
        breaks = 0;
        goalCount.textContent = breaks;
    }

    document.getElementById('break-button').addEventListener('click', function() {
        breaks++;
        breakCounter.textContent = breaks;
        checkDailyGoal();
    });
});
