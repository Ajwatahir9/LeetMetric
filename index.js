document.addEventListener("DOMContentLoaded", function () {
    const searchButton = document.getElementById('search-btn');
    const usernameInput = document.getElementById('user-input');
    const statsContainer = document.querySelector('.stats-container');
    const easyProgressCircle = document.querySelector('.easy-progress');
    const mediumProgressCircle = document.querySelector('.medium-progress');
    const hardProgressCircle = document.querySelector('.hard-progress');
    const easyLabel = document.getElementById('easy-label');
    const mediumLabel = document.getElementById('medium-label');
    const hardLabel = document.getElementById('hard-label');

    function validateUsername(username) {
        if (username.trim() === '') {
            alert("Please enter a valid username");
            return false;
        }
        const regex = /^[a-zA-Z0-9_]+$/;
        return regex.test(username);
    }

    // 🔹 Update circle + text
    function updateProgress(solved, total, label, circle, difficulty) {
        const progressDegree = (solved / total) * 100;
        circle.style.setProperty('--progress-degree', `${progressDegree}%`);
          label.textContent = `${solved}/${total} ${difficulty}`;

    }

    function displayUserData(parsedData) {
        const totalEasyQues = parsedData.totalEasy;
        const totalMediumQues = parsedData.totalMedium;
        const totalHardQues = parsedData.totalHard;

        const solvedTotalEasyQues = parsedData.easySolved;
        const solvedTotalMediumQues = parsedData.mediumSolved;
        const solvedTotalHardQues = parsedData.hardSolved;

        // 🔹 Pass difficulty name also
        updateProgress(solvedTotalEasyQues, totalEasyQues, easyLabel, easyProgressCircle, "Easy");
        updateProgress(solvedTotalMediumQues, totalMediumQues, mediumLabel, mediumProgressCircle, "Medium");
        updateProgress(solvedTotalHardQues, totalHardQues, hardLabel, hardProgressCircle, "Hard");
    }

    async function fetchUserDetails(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
        try {
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;
            const response = await fetch(url);

            if (!response.ok) throw new Error("Network response was not ok");

            const parsedData = await response.json();
            console.log(parsedData);

            if (parsedData.status === "error") {
                statsContainer.innerHTML = `<p>No data found for "${username}"</p>`;
                return;
            }

            displayUserData(parsedData);
        } catch (error) {
            statsContainer.innerHTML = `<p>Error: ${error.message}</p>`;
        } finally {
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    searchButton.addEventListener('click', function () {
        const username = usernameInput.value;
        if (validateUsername(username)) {
            fetchUserDetails(username);
        }
    });
});
