// script.js

document.addEventListener("DOMContentLoaded", () => {
    const stars = document.querySelectorAll(".stars i");
    const ratingInput = document.getElementById("rating");
    const ratingText = document.getElementById("ratingText");
    const feedbackForm = document.getElementById("feedbackForm");
    const feedbackList = document.getElementById("feedbackList");
    const totalFeedback = document.getElementById("totalFeedback");
    const averageRating = document.getElementById("averageRating");
    const categoryFilter = document.getElementById("categoryFilter");
    const ratingFilter = document.getElementById("ratingFilter");

    let feedbacks = [];

    // ⭐ Star rating system
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const ratingValue = parseInt(star.getAttribute("data-rating"));
            ratingInput.value = ratingValue;

            stars.forEach(s => {
                s.classList.remove("active");
                if (parseInt(s.getAttribute("data-rating")) <= ratingValue) {
                    s.classList.add("active");
                }
            });

            ratingText.textContent = `${ratingValue} Star${ratingValue > 1 ? "s" : ""}`;
        });
    });

    // 📝 Handle form submission
    feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const category = document.getElementById("category").value;
        const itemName = document.getElementById("itemName").value.trim();
        const rating = parseInt(ratingInput.value);
        const comments = document.getElementById("comments").value.trim();

        if (!name || !category || !itemName || !comments || !rating) {
            alert("Please fill all required fields!");
            return;
        }

        const newFeedback = {
            name,
            email,
            category,
            itemName,
            rating,
            comments,
            date: new Date().toLocaleString()
        };

        feedbacks.push(newFeedback);
        feedbackForm.reset();
        ratingInput.value = "";
        ratingText.textContent = "Click to rate";
        stars.forEach(s => s.classList.remove("active"));

        updateFeedbackList();
        updateStats();
    });

    // 🧮 Update feedback list
    function updateFeedbackList() {
        const selectedCategory = categoryFilter.value;
        const selectedRating = ratingFilter.value;

        let filteredFeedbacks = feedbacks.filter(fb => {
            return (
                (selectedCategory === "" || fb.category === selectedCategory) &&
                (selectedRating === "" || fb.rating === parseInt(selectedRating))
            );
        });

        feedbackList.innerHTML = "";

        if (filteredFeedbacks.length === 0) {
            feedbackList.innerHTML = `
                <div class="no-feedback">
                    <i class="fas fa-comments"></i>
                    <p>No feedback found.</p>
                </div>`;
            return;
        }

        filteredFeedbacks.forEach(fb => {
            const feedbackItem = document.createElement("div");
            feedbackItem.classList.add("feedback-item");
            feedbackItem.innerHTML = `
                <div class="feedback-header">
                    <h3>${fb.itemName} <span class="category">(${fb.category})</span></h3>
                    <div class="stars-display">
                        ${"★".repeat(fb.rating)}${"☆".repeat(5 - fb.rating)}
                    </div>
                </div>
                <p class="comments">"${fb.comments}"</p>
                <div class="feedback-footer">
                    <span class="author">– ${fb.name}</span>
                    <span class="date">${fb.date}</span>
                </div>
            `;
            feedbackList.appendChild(feedbackItem);
        });
    }

    // 📊 Update stats (total reviews + avg rating)
    function updateStats() {
        totalFeedback.textContent = feedbacks.length;

        const avg =
            feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / feedbacks.length || 0;

        averageRating.textContent = avg.toFixed(1);
    }

    // 🧭 Filters
    categoryFilter.addEventListener("change", updateFeedbackList);
    ratingFilter.addEventListener("change", updateFeedbackList);
});