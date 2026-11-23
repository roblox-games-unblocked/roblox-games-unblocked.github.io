// assets/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isActive = mainNav.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
            
            // Toggle icons
            if (isActive) {
                menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            } else {
                menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        });
    }

    // Dropdown Handling for Mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector(':scope > a') || dropdown.querySelector('a');
        const content = dropdown.querySelector('.dropdown-content');
        if (link && content) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    const isOpen = dropdown.classList.toggle('active');
                    dropdown.classList.toggle('open', isOpen);
                    content.style.display = isOpen ? 'block' : 'none';
                    
                    // Toggle dropdown indicator arrow if text contains ▾ or ▴
                    if (link.childNodes.length > 0) {
                        for (let node of link.childNodes) {
                            if (node.nodeType === Node.TEXT_NODE && (node.nodeValue.includes('▾') || node.nodeValue.includes('▴'))) {
                                node.nodeValue = isOpen ? node.nodeValue.replace('▾', '▴') : node.nodeValue.replace('▴', '▾');
                                break;
                            }
                        }
                    }
                }
            });
        }
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && mainNav && menuToggle) {
            if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                }
            }
        }
    });

    // Close mobile nav when clicking a regular navigation link (not the dropdown toggle)
    if (mainNav) {
        mainNav.querySelectorAll('a').forEach(navLink => {
            if (!navLink.closest('.dropdown') || navLink.closest('.dropdown-content')) {
                navLink.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        mainNav.classList.remove('active');
                        if (menuToggle) {
                            menuToggle.setAttribute('aria-expanded', 'false');
                            menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                        }
                    }
                });
            }
        });
    }

    // Reset styles on window resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                if (menuToggle) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                }
            }
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active', 'open');
                const content = dropdown.querySelector('.dropdown-content');
                if (content) {
                    content.style.display = '';
                }
                const link = dropdown.querySelector(':scope > a') || dropdown.querySelector('a');
                if (link) {
                    for (let node of link.childNodes) {
                        if (node.nodeType === Node.TEXT_NODE && node.nodeValue.includes('▴')) {
                            node.nodeValue = node.nodeValue.replace('▴', '▾');
                            break;
                        }
                    }
                }
            });
        }
    });

    // Social Sharing Functions
    window.shareOnFacebook = function(url) {
        const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        window.open(shareUrl, 'facebook-share-dialog', 'width=626,height=436');
        return false;
    };

    window.shareOnTwitter = function(url, text) {
        const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        window.open(shareUrl, 'twitter-share-dialog', 'width=626,height=436');
        return false;
    };

    // Panic Button (Escape Key)
    const PANIC_URL = 'https://www.google.com/search?q=historical+events+of+the+18th+century';
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.location.href = PANIC_URL;
        }
    });

    // Smooth Scroll for Internal Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
