const buttons = document.querySelectorAll('.unavailable-service-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const targetId = btn.dataset.target;
        const block = document.getElementById(targetId);

        // inject message
        block.innerHTML = `
            <strong>
                <i class="fa-solid fa-bell"></i> Notification
            </strong>
            <p class="unavailable-message-paragraph">
                Thank you for trying to use this service,
                but currently the service is unavailable.
                We'll notify you when it becomes available.
            </p>
        `;

        // toggle visibility
        if (block.style.display === 'none' || block.style.display === '') {
            block.style.display = 'flex';
        } else {
            block.style.display = 'none';
        }
    });
});
