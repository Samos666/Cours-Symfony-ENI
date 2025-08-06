// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupTableOfContents();
    setupSectionToggling();
    setupCopyButtons();
    setupScrollAnimations();
    setupSmoothScrolling();
    setupThemeSwitcher();
    // Supprimé showFirstSection() pour ne pas ouvrir de section au chargement
}

// Configuration de la table des matières
function setupTableOfContents() {
    const tocLinks = document.querySelectorAll('.toc-group-items a');
    
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Retirer la classe active de tous les liens
            tocLinks.forEach(l => l.classList.remove('active'));
            
            // Ajouter la classe active au lien cliqué
            this.classList.add('active');
            
            // Obtenir l'ID de la section
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            
            if (section) {
                const content = section.querySelector('.section-content');
                const header = section.querySelector('h2');
                
                // Masquer toutes les autres sections
                hideAllSections();
                
                // Afficher cette section
                content.classList.add('active');
                header.classList.add('expanded');
                
                // Rotation de l'icône
                const icon = header.querySelector('.fa-chevron-down');
                if (icon) {
                    icon.style.transform = 'rotate(180deg)';
                }
                
                // Faire défiler pour positionner le titre sous la table des matières
                scrollToSectionHeader(section);
            }
        });
    });
}

// Configuration du toggle des sections
function setupSectionToggling() {
    const sectionHeaders = document.querySelectorAll('.section h2');
    
    sectionHeaders.forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const section = this.parentElement;
            const content = section.querySelector('.section-content');
            
            if (content.classList.contains('active')) {
                content.classList.remove('active');
                this.classList.remove('expanded');
            } else {
                // Masquer toutes les autres sections
                hideAllSections();
                
                // Afficher cette section
                content.classList.add('active');
                this.classList.add('expanded');
                
                // Mettre à jour la table des matières
                updateActiveLink(section.id);
                
                // Faire défiler pour positionner le titre sous la table des matières
                scrollToSectionHeader(section);
            }
        });
        
        // Ajouter une icône pour indiquer que c'est cliquable
        const icon = document.createElement('i');
        icon.className = 'fas fa-chevron-down';
        icon.style.marginLeft = 'auto';
        icon.style.transition = 'transform 0.3s ease';
        header.appendChild(icon);
    });
}

// Fonction pour faire défiler vers le titre de section sous la table des matières
function scrollToSectionHeader(section) {
    const tableOfContents = document.querySelector('.table-of-contents');
    const tocHeight = tableOfContents.offsetHeight;
    const sectionTop = section.offsetTop;
    
    // Pour que le titre apparaisse juste sous la TOC sticky,
    // on veut que la section soit à (tocHeight + marge) pixels du haut de l'écran
    // Donc: position de scroll = sectionTop - (tocHeight + marge)
    const margin = 20; // Marge de 20px sous la TOC
    const targetPosition = sectionTop - (tocHeight + margin);
    
    window.scrollTo({
        top: Math.max(0, targetPosition), // S'assurer que la position n'est pas négative
        behavior: 'smooth'
    });
}

// Masquer toutes les sections
function hideAllSections() {
    const allContents = document.querySelectorAll('.section-content');
    const allHeaders = document.querySelectorAll('.section h2');
    
    allContents.forEach(content => {
        content.classList.remove('active');
    });
    
    allHeaders.forEach(header => {
        header.classList.remove('expanded');
        const icon = header.querySelector('.fa-chevron-down');
        if (icon) {
            icon.style.transform = 'rotate(0deg)';
        }
    });
}

// Afficher une section spécifique
function showSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const content = section.querySelector('.section-content');
        const header = section.querySelector('h2');
        
        if (content && header) {
            content.classList.add('active');
            header.classList.add('expanded');
            
            // Rotation de l'icône
            const icon = header.querySelector('.fa-chevron-down');
            if (icon) {
                icon.style.transform = 'rotate(180deg)';
            }
            
            // Attendre un peu que l'animation se termine puis faire défiler
            setTimeout(() => {
                scrollToSectionHeader(section);
            }, 100);
        }
    }
}

// Mettre à jour le lien actif dans la table des matières
function updateActiveLink(sectionId) {
    const tocLinks = document.querySelectorAll('.toc-group-items a');
    tocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
}

// Afficher la première section par défaut
function showFirstSection() {
    const firstSection = document.querySelector('.section');
    if (firstSection) {
        const firstSectionId = firstSection.id;
        showSection(firstSectionId);
        updateActiveLink(firstSectionId);
    }
}

// Configuration des boutons de copie
function setupCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const codeBlock = this.closest('.code-block');
            const code = codeBlock.querySelector('code');
            const text = code.textContent;
            
            // Copier le texte
            navigator.clipboard.writeText(text).then(() => {
                // Feedback visuel
                showCopyFeedback(this);
            }).catch(() => {
                // Fallback pour les navigateurs plus anciens
                fallbackCopyTextToClipboard(text, this);
            });
        });
    });
}

// Feedback visuel pour la copie
function showCopyFeedback(button) {
    const originalHTML = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Copié!';
    button.classList.add('copied');
    
    setTimeout(() => {
        button.innerHTML = originalHTML;
        button.classList.remove('copied');
    }, 2000);
}

// Fallback pour la copie (navigateurs anciens)
function fallbackCopyTextToClipboard(text, button) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyFeedback(button);
    } catch (err) {
        console.error('Erreur lors de la copie:', err);
    }
    
    document.body.removeChild(textArea);
}

// Animations lors du scroll
function setupScrollAnimations() {
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Smooth scrolling pour tous les liens d'ancre
function setupSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Fonction de recherche (bonus)
function setupSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Rechercher dans le cours...';
    searchInput.className = 'search-input';
    
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.appendChild(searchInput);
    
    const toc = document.querySelector('.table-of-contents');
    toc.insertBefore(searchContainer, toc.querySelector('ul'));
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const sections = document.querySelectorAll('.section');
        
        if (searchTerm === '') {
            // Réinitialiser l'affichage
            sections.forEach(section => {
                section.style.display = 'block';
                removeHighlights(section);
            });
            return;
        }
        
        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                section.style.display = 'block';
                highlightSearchTerm(section, searchTerm);
            } else {
                section.style.display = 'none';
                removeHighlights(section);
            }
        });
    });
}

// Surligner les termes de recherche
function highlightSearchTerm(element, term) {
    removeHighlights(element);
    
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    const textNodes = [];
    let node;
    
    while (node = walker.nextNode()) {
        textNodes.push(node);
    }
    
    textNodes.forEach(textNode => {
        const text = textNode.textContent;
        const regex = new RegExp(`(${term})`, 'gi');
        
        if (regex.test(text)) {
            const span = document.createElement('span');
            span.innerHTML = text.replace(regex, '<span class="highlight">$1</span>');
            textNode.parentNode.replaceChild(span, textNode);
        }
    });
}

// Supprimer les surlignages
function removeHighlights(element) {
    const highlights = element.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
        const parent = highlight.parentNode;
        parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
        parent.normalize();
    });
}

// Fonctionnalités bonus
function addProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    
    document.body.insertBefore(progressBar, document.body.firstChild);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        const progressFill = document.querySelector('.progress-fill');
        progressFill.style.width = scrolled + '%';
    });
}

// Mode sombre/clair
function setupThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.setAttribute('aria-label', 'Basculer le thème');
    
    document.querySelector('header').appendChild(themeToggle);
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        const isDark = document.body.classList.contains('dark-theme');
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        
        // Sauvegarder la préférence
        localStorage.setItem('darkTheme', isDark);
    });
    
    // Charger la préférence sauvegardée
    const savedTheme = localStorage.getItem('darkTheme');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

// Raccourcis clavier
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Échap pour fermer toutes les sections
        if (e.key === 'Escape') {
            hideAllSections();
        }
        
        // Ctrl/Cmd + F pour focus sur la recherche
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Flèches pour navigation
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            const activeLink = document.querySelector('.toc-group-items a.active');
            if (activeLink) {
                const links = Array.from(document.querySelectorAll('.toc-group-items a'));
                const currentIndex = links.indexOf(activeLink);
                
                let nextIndex;
                if (e.key === 'ArrowDown') {
                    nextIndex = (currentIndex + 1) % links.length;
                } else {
                    nextIndex = currentIndex > 0 ? currentIndex - 1 : links.length - 1;
                }
                
                if (e.altKey) { // Alt + flèche pour naviguer
                    e.preventDefault();
                    links[nextIndex].click();
                }
            }
        }
    });
}

// Initialiser les fonctionnalités bonus (optionnel)
document.addEventListener('DOMContentLoaded', function() {
    // Décommenter les lignes suivantes pour activer les fonctionnalités bonus
    // setupSearch();
    // addProgressBar();
    // setupThemeToggle();
    // setupKeyboardShortcuts();
});

// Gestion des erreurs
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
});

// Animation de chargement
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Redimensionnement de fenêtre
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Recalculer les positions si nécessaire lors du redimensionnement
    }, 250);
});

// Configuration du changement de thème
function setupThemeSwitcher() {
    const lightBtn = document.getElementById('light-theme-btn');
    const darkBtn = document.getElementById('dark-theme-btn');
    const body = document.body;
    
    // Vérifier s'il y a une préférence sauvegardée
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        setDarkTheme();
    } else {
        setLightTheme();
    }
    
    // Écouteurs d'événements pour les boutons
    lightBtn.addEventListener('click', function() {
        setLightTheme();
        localStorage.setItem('theme', 'light');
    });
    
    darkBtn.addEventListener('click', function() {
        setDarkTheme();
        localStorage.setItem('theme', 'dark');
    });
    
    function setLightTheme() {
        body.classList.remove('dark-theme');
        lightBtn.classList.add('active');
        darkBtn.classList.remove('active');
    }
    
    function setDarkTheme() {
        body.classList.add('dark-theme');
        darkBtn.classList.add('active');
        lightBtn.classList.remove('active');
    }
}