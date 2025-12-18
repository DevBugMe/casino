/**
 * Vanilla JavaScript for Casino Reviews Site
 * Features: Mobile navigation, sticky header, FAQ accordion, table responsiveness
 */

(function() {
    'use strict';

    // ================================================================
    // Mobile Navigation Toggle
    // ================================================================
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                navToggle.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.navbar')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navLinks.classList.remove('active');
            }
        });
    }

    // ================================================================
    // Sticky Header Enhancement
    // ================================================================
    const siteHeader = document.querySelector('.site-header');
    let lastScrollTop = 0;
    let isScrollingDown = false;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
        
        if (currentScroll > lastScrollTop) {
            isScrollingDown = true;
        } else {
            isScrollingDown = false;
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }, false);

    // ================================================================
    // Smooth Scroll for Anchor Links
    // ================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ================================================================
    // Table Responsiveness Enhancement
    // ================================================================
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        // Add responsive wrapper if not already present
        if (!table.parentElement.classList.contains('table-wrapper')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper-responsive';
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
        }

        // Add data attributes for mobile display
        const rows = table.querySelectorAll('tbody tr');
        const headerCells = table.querySelectorAll('thead th');
        
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            cells.forEach((cell, index) => {
                if (headerCells[index]) {
                    cell.setAttribute('data-label', headerCells[index].textContent);
                }
            });
        });
    });

    // ================================================================
    // Interactive Casino Cards
    // ================================================================
    const casinoCards = document.querySelectorAll('.casino-card');
    casinoCards.forEach(card => {
        // Add smooth transitions for hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ================================================================
    // Lazy Loading Support
    // ================================================================
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '50px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements that should appear on scroll
        const observableElements = document.querySelectorAll('section, article, .casino-card');
        observableElements.forEach(element => {
            observer.observe(element);
        });
    }

    // ================================================================
    // FAQ Accordion Functionality
    // ================================================================
    const faqQuestions = document.querySelectorAll('[role="region"]');
    faqQuestions.forEach(question => {
        // Create simple accordion toggle
        const button = document.createElement('button');
        button.className = 'faq-toggle';
        button.setAttribute('aria-expanded', 'false');
        
        question.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                const isExpanded = this.getAttribute('aria-expanded') === 'true';
                this.setAttribute('aria-expanded', !isExpanded);
            }
        });
    });

    // ================================================================
    // Rating Star Animation
    // ================================================================
    const ratings = document.querySelectorAll('.rating');
    ratings.forEach(rating => {
        // Add a subtle animation on page load
        rating.style.animation = 'fadeInScale 0.6s ease-out';
    });

    // Add CSS animation dynamically
    if (!document.querySelector('style[data-animations]')) {
        const style = document.createElement('style');
        style.setAttribute('data-animations', 'true');
        style.textContent = `
            @keyframes fadeInScale {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            section {
                animation: slideInUp 0.6s ease-out backwards;
            }
            
            section:nth-child(1) { animation-delay: 0s; }
            section:nth-child(2) { animation-delay: 0.1s; }
            section:nth-child(3) { animation-delay: 0.2s; }
            
            .casino-card {
                transition: all 0.3s ease-in-out;
            }
            
            .casino-card:hover {
                transform: translateY(-2px);
            }
        `;
        document.head.appendChild(style);
    }

    // ================================================================
    // Read More Functionality (if needed)
    // ================================================================
    function truncateText(element, maxLength) {
        const text = element.textContent;
        if (text.length > maxLength) {
            element.textContent = text.substring(0, maxLength) + '...';
            return true;
        }
        return false;
    }

    // ================================================================
    // External Link Handling
    // ================================================================
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // ================================================================
    // Keyboard Navigation Enhancement
    // ================================================================
    document.addEventListener('keydown', function(event) {
        // Close mobile menu with Escape key
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            navToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('active');
        }
    });

    // ================================================================
    // Performance: Debounce Resize Events
    // ================================================================
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    const handleResize = debounce(function() {
        // Handle window resize if needed
        const width = window.innerWidth;
        
        // Toggle nav visibility based on screen size
        if (width > 768) {
            navToggle.setAttribute('aria-expanded', 'false');
            navLinks.classList.remove('active');
        }
    }, 250);

    window.addEventListener('resize', handleResize);

    // ================================================================
    // Table Sorting Enhancement
    // ================================================================
    const sortableTables = document.querySelectorAll('table');
    sortableTables.forEach(table => {
        const headers = table.querySelectorAll('thead th');
        
        headers.forEach((header, index) => {
            header.style.cursor = 'pointer';
            header.setAttribute('data-column', index);
            header.setAttribute('title', 'Click to sort');
            
            header.addEventListener('click', function() {
                sortTable(table, index);
            });
        });
    });

    function sortTable(table, columnIndex) {
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        
        // Toggle sort direction
        const isAscending = table.dataset.sortAscending !== 'true';
        table.dataset.sortColumn = columnIndex;
        table.dataset.sortAscending = isAscending;
        
        rows.sort((a, b) => {
            const aValue = a.cells[columnIndex].textContent.trim();
            const bValue = b.cells[columnIndex].textContent.trim();
            
            // Try numeric sort
            const aNum = parseFloat(aValue);
            const bNum = parseFloat(bValue);
            
            if (!isNaN(aNum) && !isNaN(bNum)) {
                return isAscending ? aNum - bNum : bNum - aNum;
            }
            
            // Fall back to string sort
            return isAscending 
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        });
        
        rows.forEach(row => tbody.appendChild(row));
    }

    // ================================================================
    // Copy to Clipboard Functionality
    // ================================================================
    const copyableElements = document.querySelectorAll('[data-copyable]');
    copyableElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent;
            
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    // Show brief feedback
                    const original = this.textContent;
                    this.textContent = 'Copied!';
                    setTimeout(() => {
                        this.textContent = original;
                    }, 2000);
                });
            }
        });
    });

    // ================================================================
    // Analytics & User Tracking (Optional)
    // ================================================================
    function trackEvent(eventName, eventData) {
        if (window.gtag) {
            window.gtag('event', eventName, eventData);
        }
        
        // Fallback: Log to console in development
        if (window.location.hostname === 'localhost') {
            console.log(`Event: ${eventName}`, eventData);
        }
    }

    // Track casino card clicks
    casinoCards.forEach(card => {
        card.addEventListener('click', function() {
            const casinoName = this.querySelector('h3').textContent;
            trackEvent('casino_card_clicked', {
                casino: casinoName,
                timestamp: new Date().toISOString()
            });
        });
    });

    // Track external link clicks
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('external_link_clicked', {
                url: this.href,
                text: this.textContent
            });
        });
    });

    // ================================================================
    // Page Visibility Detection
    // ================================================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Page is hidden
            trackEvent('page_hidden', {
                timestamp: new Date().toISOString()
            });
        } else {
            // Page is visible
            trackEvent('page_visible', {
                timestamp: new Date().toISOString()
            });
        }
    });

    // ================================================================
    // Initialize on DOM Ready
    // ================================================================
    function initializeApp() {
        // Add any additional initialization here
        console.log('Casino reviews site initialized');
        
        // Set focus on main content for accessibility
        const mainContent = document.querySelector('main');
        if (mainContent) {
            mainContent.setAttribute('tabindex', '-1');
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeApp);
    } else {
        initializeApp();
    }

})();
