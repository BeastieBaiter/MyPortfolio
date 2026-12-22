if (document.getElementById('my-work-link')) {
    document.getElementById('my-work-link').addEventListener('click', event => {
        event.preventDefault();
        document.getElementById('my-work-section').scrollIntoView({behavior: "smooth"})
    })
}

if (document.getElementById('my-skills-link')) {
    document.getElementById('my-skills-link').addEventListener('click', event => {
        event.preventDefault();
        document.getElementById('my-skills-section').scrollIntoView({behavior: "smooth"})
    })
}

const EMAIL = "pamplona1999@gmail.com";
const SOCIAL_LINKS = {
    itch: "https://beastiebaiter.itch.io/",
    twitter: "https://x.com/Beastie_baiter",
    linkedin: "https://www.linkedin.com/in/joão-pedro-pamplona-4a025a253"
};

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("footer-itch-link").href = SOCIAL_LINKS.itch;
    document.getElementById("footer-twitter-link").href = SOCIAL_LINKS.twitter;
    document.getElementById("footer-linkedin-link").href = SOCIAL_LINKS.linkedin;
    document.getElementById("footer-email-link").href = `mailto:${EMAIL}`;
    document.getElementById("email-link").href = `mailto:${EMAIL}`;
});

// Filter functionality
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-page-card');
const projectSections = document.querySelectorAll('.project-section');
const knownFilters = new Set(Array.from(filterButtons, button => button.dataset.filter));
knownFilters.delete('all');
let activeFilters = new Set();

// Links shared before the filters were merged still use these values
const OLD_FILTERS = new Map([
    ['game-programming', 'programming'],
    ['systems-programming', 'programming'],
    ['ui-programming', 'programming'],
    ['lead-programmer', 'programming'],
    ['project-lead', 'production'],
    ['game-director', 'production'],
    ['producing', 'production'],
    ['project-management', 'production'],
    ['level-design', 'game-design']
]);

// Initialize filters from URL on page load
function initializeFromURL() {
    const filtersParam = new URLSearchParams(window.location.search).get('filters') || '';

    activeFilters = new Set(
        filtersParam.split(',')
            .map(filter => OLD_FILTERS.get(filter) || filter)
            .filter(filter => knownFilters.has(filter))
    );
    applyFilters();
}

// Update URL when filters change
function updateURL() {
    const url = new URL(window.location);

    if (activeFilters.size === 0) {
        url.searchParams.delete('filters');
    } else {
        url.searchParams.set('filters', Array.from(activeFilters).join(','));
    }

    window.history.pushState({}, '', url);
}

function applyFilters() {
    const showAll = activeFilters.size === 0;

    filterButtons.forEach(button => {
        const filter = button.dataset.filter;
        const pressed = filter === 'all' ? showAll : activeFilters.has(filter);
        button.classList.toggle('active', pressed);
        button.setAttribute('aria-pressed', String(pressed));
    });

    // Show a card if it has ANY of the active filters
    projectCards.forEach(card => {
        const matches = showAll || card.dataset.tags.split(',').some(tag => activeFilters.has(tag));
        card.classList.toggle('hidden', !matches);
    });

    // Hide a section, heading included, when none of its cards match
    projectSections.forEach(section => {
        section.hidden = !section.querySelector('.project-page-card:not(.hidden)');
    });
}

// Only the home page has filter buttons; other pages also load this script
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            if (filter === 'all') {
                activeFilters.clear();
            } else if (activeFilters.has(filter)) {
                activeFilters.delete(filter);
            } else {
                activeFilters.add(filter);
            }

            applyFilters();
            updateURL();
        });
    });

    // Back and forward buttons
    window.addEventListener('popstate', initializeFromURL);

    initializeFromURL();
}
