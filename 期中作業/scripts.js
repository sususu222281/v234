// Tailwind Configuration
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        darkMode: "class",
        theme: {
            extend: {
                "colors": {
                    "tertiary-fixed": "#cae6ff",
                    "tertiary": "#3f627c",
                    "outline-variant": "#d4c4b2",
                    "secondary": "#705b40",
                    "tertiary-container": "#afd3f1",
                    "inverse-primary": "#f5bc68",
                    "on-secondary-container": "#766145",
                    "error-container": "#ffdad6",
                    "tertiary-fixed-dim": "#a7cbe9",
                    "surface-container": "#eaedff",
                    "surface-dim": "#cdd9ff",
                    "secondary-fixed": "#fbdebb",
                    "on-tertiary-fixed": "#001e2f",
                    "on-tertiary-container": "#385b75",
                    "on-error-container": "#93000a",
                    "on-surface": "#001945",
                    "on-tertiary": "#ffffff",
                    "on-surface-variant": "#504538",
                    "on-secondary-fixed-variant": "#57432a",
                    "secondary-fixed-dim": "#dec2a1",
                    "surface-variant": "#d9e2ff",
                    "surface-container-highest": "#d9e2ff",
                    "on-primary": "#ffffff",
                    "inverse-on-surface": "#eef0ff",
                    "on-secondary-fixed": "#271904",
                    "surface": "#faf8ff",
                    "primary-container": "#ffc570",
                    "surface-tint": "#805606",
                    "surface-container-lowest": "#ffffff",
                    "on-primary-container": "#795000",
                    "background": "#faf8ff",
                    "on-tertiary-fixed-variant": "#264a63",
                    "on-primary-fixed-variant": "#624000",
                    "surface-container-high": "#e1e7ff",
                    "primary-fixed": "#ffddb2",
                    "on-secondary": "#ffffff",
                    "primary-fixed-dim": "#f5bc68",
                    "error": "#ba1a1a",
                    "outline": "#827566",
                    "on-error": "#ffffff",
                    "secondary-container": "#fbdebb",
                    "surface-bright": "#faf8ff",
                    "primary": "#805606",
                    "surface-container-low": "#f2f3ff",
                    "on-primary-fixed": "#291800",
                    "on-background": "#001945",
                    "inverse-surface": "#162e5f",
                    "brand-navy": "#1A3263",
                    "brand-cream": "#EFD2B0",
                    "brand-slate": "#547792",
                    "brand-accent": "#FFC570"
                },
                "borderRadius": {
                    "DEFAULT": "0.25rem",
                    "lg": "0.5rem",
                    "xl": "0.75rem",
                    "full": "9999px"
                },
                "spacing": {
                    "container-max": "1280px",
                    "margin-mobile": "16px",
                    "gutter": "24px",
                    "base": "8px",
                    "section-gap": "80px",
                    "margin-desktop": "40px"
                },
                "fontFamily": {
                    "button": ["Plus Jakarta Sans"],
                    "label-caps": ["Plus Jakarta Sans"],
                    "h1": ["Epilogue"],
                    "h3": ["Epilogue"],
                    "body-md": ["Plus Jakarta Sans"],
                    "body-lg": ["Plus Jakarta Sans"],
                    "h2": ["Epilogue"]
                },
                "fontSize": {
                    "button": ["16px", {"lineHeight": "1", "fontWeight": "600"}],
                    "label-caps": ["12px", {"lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "700"}],
                    "h1": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                    "h3": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
                    "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
                    "h2": ["32px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600"}]
                }
            },
        },
    };
}

// Navigation and UI Logic
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const body = document.body;

    function toggleDrawer() {
        if (body.classList.contains('drawer-closed')) {
            body.classList.remove('drawer-closed');
            body.classList.add('drawer-open');
        } else {
            body.classList.remove('drawer-open');
            body.classList.add('drawer-closed');
        }
    }

    if (menuToggle && sidebarOverlay) {
        menuToggle.addEventListener('click', toggleDrawer);
        sidebarOverlay.addEventListener('click', toggleDrawer);
    }

    // Sidebar Collapse Logic
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            body.classList.toggle('sidebar-collapsed');
            const icon = collapseBtn.querySelector('.material-symbols-outlined');
            if (body.classList.contains('sidebar-collapsed')) {
                icon.textContent = 'menu';
            } else {
                icon.textContent = 'menu_open';
            }
        });
    }

    // Initial desktop state check for drawer
    if (window.innerWidth >= 1024 && body.classList.contains('drawer-closed')) {
        body.classList.remove('drawer-closed');
        body.classList.add('drawer-open');
    }
});
