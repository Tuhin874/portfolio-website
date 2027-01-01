/* =====================================
   MiniMix - Filtering Library
===================================== */

function minimix(container) {

    // Get all filter buttons
    const buttons = document.querySelectorAll('[data-filter]');

    // Get all project items
    const items = container.querySelectorAll('.mix');

    // Add click event to filter buttons
    buttons.forEach(button => {

        button.addEventListener('click', function () {

            // Get selected filter
            const filter = this.dataset.filter;

            // Check every project
            items.forEach(item => {

                // Show all projects
                if (filter === 'all') {
                    item.style.display = '';

                } 

                // Show matching category
                else if (item.matches(filter)) {
                    item.style.display = '';

                } 

                // Hide non-matching projects
                else {
                    item.style.display = 'none';
                }

            });

        });

    });

}