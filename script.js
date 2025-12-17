// Function to check submenu position and adjust based on available space
const adjustSubmenuPosition = (submenu) => {
    const submenuRect = submenu.getBoundingClientRect();
    const windowWidth = window.innerWidth;

    // If submenu overflows to the right, position it to the left
    if (submenuRect.right > windowWidth) {
        submenu.classList.add('submenu-left'); // Open to the left
    } else {
        submenu.classList.remove('submenu-left'); // Open to the right
    }
};

// Initialize a flag to avoid multiple adjustments for the same submenu
const submenuPositionAdjusted = new Map();

const handleSubmenuDisplay = () => {
    const submenus = document.querySelectorAll('.submenu');

    submenus.forEach(submenu => {
        const submenuParent = submenu.closest('li');
        
        // Add event listener for mouseenter on parent li (show submenu)
        submenuParent.addEventListener('mouseenter', () => {
            // If the position hasn't been adjusted before, adjust it
            if (!submenuPositionAdjusted.has(submenu)) {
                adjustSubmenuPosition(submenu);
                submenuPositionAdjusted.set(submenu, true);  // Mark it as adjusted
            }
        });

        // Remove event listener once submenu is hidden (to clean up state)
        submenuParent.addEventListener('mouseleave', () => {
            submenuPositionAdjusted.delete(submenu);  // Reset for next hover
        });
    });
};

// Call the function when the window is resized or loaded
window.addEventListener('resize', handleSubmenuDisplay);
window.addEventListener('load', handleSubmenuDisplay);

// Also ensure to call the function when a submenu is displayed
document.querySelectorAll('.nav-links li').forEach(item => {
    item.addEventListener('mouseenter', handleSubmenuDisplay);
});
