document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       DRAG & DROP (INDEX PAGE)
    ========================== */

    const container = document.getElementById("subjects-container");

    if (container) {

        let draggedItem = null;

        container.querySelectorAll(".subject-card").forEach(card => {

            card.addEventListener("dragstart", function () {
                draggedItem = this;
                this.style.opacity = "0.5";
            });

            card.addEventListener("dragend", function () {
                this.style.opacity = "1";
            });

        });

        container.addEventListener("dragover", function (e) {
            e.preventDefault();
            const afterElement = getDragAfterElement(container, e.clientY);

            if (afterElement == null) {
                container.appendChild(draggedItem);
            } else {
                container.insertBefore(draggedItem, afterElement);
            }
        });

        function getDragAfterElement(container, y) {
            const elements = [...container.querySelectorAll(".subject-card:not([style*='opacity: 0.5'])")];

            return elements.reduce((closest, child) => {
                const box = child.getBoundingClientRect();
                const offset = y - box.top - box.height / 2;

                if (offset < 0 && offset > closest.offset) {
                    return { offset: offset, element: child };
                } else {
                    return closest;
                }
            }, { offset: Number.NEGATIVE_INFINITY }).element;
        }
    }

    /* =========================
       PROGRESS BAR (RESULT PAGE)
    ========================== */

    const selects = document.querySelectorAll(".status-select");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");

    if (selects.length > 0 && progressBar && progressText) {

        function updateProgress() {
            let completed = 0;

            selects.forEach(select => {
                if (select.value === "Completed") {
                    completed++;
                }
            });

            const total = selects.length;
            const percentage = Math.round((completed / total) * 100);

            progressBar.style.width = percentage + "%";
            progressText.innerText = percentage + "% Completed";
        }

        // Attach event listeners
        selects.forEach(select => {
            select.addEventListener("change", updateProgress);
        });

        // Run once initially
        updateProgress();
    }

});