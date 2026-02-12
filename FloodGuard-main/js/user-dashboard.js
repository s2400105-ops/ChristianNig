document.addEventListener('keydown', function(event) {
    // Check if the key pressed is "Escape" (Esc)
    if (event.key === "Escape") {
        
        // Find the modal by the ID we just added
        const modal = document.getElementById('statusModal');

        // If the modal exists, hide it instantly
        if (modal) {
            modal.style.display = 'none';
            
            // Optional: Remove the "?edit_status=1" from the URL without reloading
            // This keeps the URL clean so if they refresh, the popup stays gone.
            const cleanURL = window.location.pathname;
            window.history.replaceState(null, null, cleanURL);
        }
    }
});