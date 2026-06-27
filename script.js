const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');

document.documentElement.setAttribute('data-theme', 'light');

const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

if (toggleSwitch) {
    toggleSwitch.addEventListener('change', switchTheme);
}

// contactForm 
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
    });
}

// scroll btn
let scrollProgress = document.getElementById("scroll-btn");

if (scrollProgress) {
    window.onscroll = function() {
        let pos = document.documentElement.scrollTop;
        let calcHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (calcHeight <= 0) return;
        
        let scrollValue = Math.round((pos * 100) / calcHeight);
        
        if (scrollValue > 100) scrollValue = 100;
        if (scrollValue < 0) scrollValue = 0;

        if (pos > 100) {
            scrollProgress.style.display = "grid";
        } else {
            scrollProgress.style.display = "none";
        }

        let titleColor = getComputedStyle(document.documentElement).getPropertyValue('--title-color').trim();
        scrollProgress.style.background = `conic-gradient(${titleColor} ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;
    };

    scrollProgress.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
    
    window.dispatchEvent(new Event('scroll'));
}

// filter teams
const filterButtons = document.querySelectorAll(".filter-btn");
const teamItems = document.querySelectorAll(".item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const activeBtn = document.querySelector(".filter-btn.active");
        if (activeBtn) activeBtn.classList.remove("active");
        button.classList.add("active");

        const target = button.getAttribute("data-target");

        teamItems.forEach(item => {
            if (target === "all" || item.getAttribute("data-category") === target) {
                item.classList.remove("hide");
                item.classList.add("show");
            } else {
                item.classList.remove("show");
                item.classList.add("hide");
            }
        });
    });
});

// Menu for mobile screen
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const body = document.body;
    
    if (!menuBtn || !navLinks) return;
    
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    const allLinks = navLinks.querySelectorAll('a');
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            body.classList.remove('menu-open');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    document.addEventListener('click', (event) => {
        if (navLinks.classList.contains('active')) {
            if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
                const icon = menuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('> a');
        if (!dropdownLink) return;
        
        dropdownLink.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                
                dropdowns.forEach(other => {
                    if (other !== dropdown && other.classList.contains('active')) {
                        other.classList.remove('active');
                    }
                });
                
                dropdown.classList.toggle('active');
            }
        });
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                body.classList.remove('menu-open');
                const icon = menuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu(); 
});


// search icon feature
const searchTrigger = document.getElementById('search-trigger');
const searchModal = document.getElementById('searchModal');
const closeSearchBtn = document.getElementById('close-search-btn');
const searchInput = document.getElementById('team-search-input');
const resultsCount = document.getElementById('search-results-count');
const resultsContainer = document.getElementById('search-results-container');

// تأمين جلب الكروت الأصلية فقط لمنع مشكلة الظهور قبل الفوتر
const teamCards = document.querySelectorAll('main .team-card, section .team-card');

if (searchTrigger && searchModal) {
    searchTrigger.addEventListener('click', function(e) {
        e.preventDefault();
        searchModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; 
        if (searchInput) searchInput.focus();
    });
}

if (closeSearchBtn && searchModal) {
    closeSearchBtn.addEventListener('click', closeModal);
}

window.addEventListener('click', function(e) {
    if (e.target === searchModal) {
        closeModal();
    }
});

function closeModal() {
    if (searchModal) searchModal.style.display = 'none';
    document.body.style.overflow = ''; 
    if (searchInput) searchInput.value = '';
    if (resultsCount) resultsCount.textContent = '';
    if (resultsContainer) resultsContainer.innerHTML = ''; 
}

if (searchInput && resultsContainer) {
    searchInput.addEventListener('input', function() {
        const filterText = searchInput.value.toLowerCase().replace(/\s+/g, '').trim();
        resultsContainer.innerHTML = ""; 
        let visibleCount = 0;

        if (filterText === "") {
            resultsCount.textContent = "";
            return;
        }

        teamCards.forEach(card => {
            if (card.closest('#searchModal')) return; // حماية إضافية من تكرار النسخ

            const nameElement = card.querySelector('h3');
            const specialtyElement = card.querySelector('.specialty');

            if (nameElement && specialtyElement) {
                const name = nameElement.textContent.toLowerCase().replace(/\s+/g, '');
                const specialty = specialtyElement.textContent.toLowerCase().replace(/\s+/g, '');

                if (name.includes(filterText) || specialty.includes(filterText)) {
                    const cardClone = card.cloneNode(true);
                    resultsContainer.appendChild(cardClone);
                    visibleCount++;
                }
            }
        });

        if (visibleCount === 0) {
            resultsCount.textContent = "No matching members found";
        } else if (visibleCount === 1) {
            resultsCount.textContent = "1 matching member found";
        } else {
            resultsCount.textContent = `${visibleCount} matching members found`;
        }
    });
}

// AI Faeture
document.addEventListener('DOMContentLoaded', () => {
    const matchBtn = document.getElementById('ai-match-btn');
    const promptInput = document.getElementById('ai-prompt');
    const resultsWrapper = document.getElementById('ai-results');
    const loader = document.querySelector('.searching-loader');
    const matchCard = document.querySelector('.match-card');
    
    const matchName = document.getElementById('match-name');
    const matchRole = document.getElementById('match-role');
    const matchDesc = document.getElementById('match-desc');
    const matchLink = document.querySelector('.match-link');

    if (matchBtn) {
        matchBtn.addEventListener('click', () => {
            const text = promptInput.value.toLowerCase().trim();
            
            if (text === "") {
                alert("Please enter what skills or expertise you are searching for!");
                return;
            }

            resultsWrapper.classList.remove('hidden');
            loader.classList.remove('hidden');
            matchCard.classList.add('hidden');

            setTimeout(() => {
                loader.classList.add('hidden');
                matchCard.classList.remove('hidden');

                if (text.includes('financial') || text.includes('bank') || text.includes('money') || text.includes('asset')) {
                    matchName.innerText = "Rachel Crisi";
                    matchRole.innerText = "Managing Director – Financial Services Practice";
                    matchDesc.innerText = "Expert in asset management, private wealth, and corporate banking leadership recruitment.";
                    matchLink.href = "financial.html";
                } else if (text.includes('search') || text.includes('recruitment') || text.includes('ceo') || text.includes('executive')) {
                    matchName.innerText = "Adams McCall";
                    matchRole.innerText = "Partner – Executive Search & Corporate Governance";
                    matchDesc.innerText = "Specializes in placing Board Directors, CEOs, and C-suite leaders across global firms.";
                    matchLink.href = "excutiveSearch.html";
                } else {
                    matchName.innerText = "Caitlin";
                    matchRole.innerText = "Senior Advisor – Leadership Advisory & Strategy";
                    matchDesc.innerText = "Specializes in leadership development, team alignment, and cultural transformation.";
                    matchLink.href = "leadershipAdvisory.html";
                }

            }, 1500);
        });
    }
});

