// Featured Games Data
const featuredGames = [
    {
        title: "Cyberpunk 2077: Phantom Liberty",
        date: "September 26, 2023",
        image: "cp2077.jpg"
    },
    {
        title: "Starfield",
        date: "September 6, 2023",
        image: "stf.jpg"
        
    },
    {
        title: "Spider-Man 2",
        date: "October 20, 2023",
        image: "spm2.jpg"
    },
    {
        title: "Assassin's Creed Mirage",
        date: "October 5, 2023",
        image: "acm.jpg"
    },
    {
        title: "Final Fantasy XVI",
        date: "June 22, 2023",
        image: "ffx.jpg"
    },
    {
        title: "Diablo IV",
        date: "June 6, 2023",
        image: "div.jpg"
    },
    {
        title: "Resident Evil 4 Remake",
        date: "March 24, 2023",
        image: "re4.jpg"
    },
    {
        title: "Hogwarts Legacy",
        date: "February 10, 2023",
        image: "hl.jpg"
    },
    {
        title: "Dead Island 2",
        date: "April 21, 2023",
        image: "di2.jpg"
    },
    {
        title: "Street Fighter 6",
        date: "June 2, 2023",
        image: "sf6.jpg"
    }
];

// Popular Games Data
const popularGames = [
    { name: "Call of Duty: Warzone", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Fortnite", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "League of Legends", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Valorant", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Minecraft", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Grand Theft Auto V", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Apex Legends", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Counter-Strike 2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Dota 2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Rocket League", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Overwatch 2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "PUBG: Battlegrounds", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Elden Ring", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "God of War Ragnarök", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "The Last of Us Part I", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Horizon Forbidden West", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Red Dead Redemption 2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Cyberpunk 2077", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "The Witcher 3: Wild Hunt", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Destiny 2", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Sea of Thieves", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" },
    { name: "Forza Horizon 5", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" }
];

// DOM Elements
const welcomeContainer = document.querySelector('.welcome-container');
const welcomeText = document.querySelector('.welcome-text');
const blakniaText = document.querySelector('.blaknia-text');
const mainContent = document.getElementById('mainContent');
const menuBtn = document.querySelector('.menu-btn');
const sidebar = document.getElementById('sidebar');
const userIcon = document.getElementById('userIcon');
const loginDropdown = document.getElementById('loginDropdown');
const gameSlider = document.getElementById('gameSlider');
const popularGamesContainer = document.getElementById('popularGames');
const searchBar = document.getElementById('searchBar');
const searchResults = document.getElementById('searchResults');
const nextBtn = document.querySelector('.next-btn');

// Initialize Featured Games Slider
function initFeaturedGames() {
    featuredGames.forEach(game => {
        const slide = document.createElement('div');
        slide.className = 'game-slide';
        slide.innerHTML = `
            <img src="${game.image}" alt="${game.title}">
            <div class="game-info">
                <h3>${game.title}</h3>
                <p>Release Date: ${game.date}</p>
            </div>
        `;
        gameSlider.appendChild(slide);
    });
}

// Initialize Popular Games
function initPopularGames() {
    popularGames.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <img src="${game.image}" alt="${game.name}">
            <h4>${game.name}</h4>
        `;
        popularGamesContainer.appendChild(gameCard);
    });
}

// Welcome Animation
function runWelcomeAnimation() {
    // Show welcome text
    setTimeout(() => {
        welcomeText.style.opacity = '1';
        welcomeText.style.transform = 'scale(1)';
    }, 500);

    // Show blaknia text
    setTimeout(() => {
        welcomeText.style.opacity = '0';
        welcomeText.style.transform = 'scale(1.5)';
        blakniaText.style.opacity = '1';
        blakniaText.style.color = '#fff';
    }, 2500);

    // Hide welcome container and show main content
    setTimeout(() => {
        welcomeContainer.style.opacity = '0';
        setTimeout(() => {
            welcomeContainer.style.display = 'none';
            mainContent.style.opacity = '1';
        }, 1000);
    }, 4500);
}

// Game Slider Functionality
let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.game-slide');
    slides.forEach((slide, i) => {
        slide.style.transform = `translateX(${100 * (i - index)}%)`;
    });
}

function nextSlide() {
    const slides = document.querySelectorAll('.game-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Search Functionality
function setupSearch() {
    searchBar.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        if (searchTerm.length === 0) {
            searchResults.classList.remove('active');
            return;
        }

        const filteredGames = popularGames.filter(game => 
            game.name.toLowerCase().includes(searchTerm))
            .slice(0, 5); // Show only top 5 results

        if (filteredGames.length > 0) {
            searchResults.innerHTML = filteredGames.map(game => `
                <div class="game-card" style="margin-bottom: 15px;">
                    <img src="${game.image}" alt="${game.name}" style="height: 100px;">
                    <h4>${game.name}</h4>
                </div>
            `).join('');
            searchResults.classList.add('active');
        } else {
            searchResults.innerHTML = '<div class="no-results">No results found for "' + searchTerm + '"</div>';
            searchResults.classList.add('active');
        }
    });
}

// Event Listeners
function setupEventListeners() {
    // Sidebar Menu
    menuBtn.addEventListener('click', function() {
        menuBtn.classList.toggle('open');
        sidebar.classList.toggle('active');
    });

    

    // Next Page Button
    nextBtn.addEventListener('click', function() {
        alert('Next page would load here in a real implementation!');
    });

    // Glow effect for buttons on hover
    document.addEventListener('mouseover', function(event) {
        if (event.target.closest('.game-card')) {
            const card = event.target.closest('.game-card');
            card.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.7)';
        }
    });

    document.addEventListener('mouseout', function(event) {
        if (event.target.closest('.game-card')) {
            const card = event.target.closest('.game-card');
            card.style.boxShadow = 'none';
        }
    });
}

// Initialize the page
function init() {
    initFeaturedGames();
    initPopularGames();
    runWelcomeAnimation();
    setupSearch();
    setupEventListeners();
    
    // Initialize slider
    showSlide(currentSlide);
    
    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Start the application
document.addEventListener('DOMContentLoaded', init);
// In the setupEventListeners function:
function setupEventListeners() {
    const closeBtn = document.getElementById('closeBtn');

    // Hamburger menu click
    menuBtn.addEventListener('click', function() {
        menuBtn.classList.add('open');
        sidebar.classList.add('active');
    });

    // Close button click
    closeBtn.addEventListener('click', function() {
        menuBtn.classList.remove('open');
        sidebar.classList.remove('active');
    });

    // Close when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.sidebar') && !event.target.closest('.menu-btn')) {
            menuBtn.classList.remove('open');
            sidebar.classList.remove('active');
        }
    });

    // Rest of your event listeners...
}

// In the setupEventListeners function:
function setupEventListeners() {
    const closeBtn = document.getElementById('closeBtn');

    // Hamburger menu click
    menuBtn.addEventListener('click', function() {
        menuBtn.classList.add('open');
        sidebar.classList.add('active');
    });

    // Close button click
    closeBtn.addEventListener('click', function() {
        menuBtn.classList.remove('open');
        sidebar.classList.remove('active');
    });

    // Close when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.sidebar') && !event.target.closest('.menu-btn')) {
            menuBtn.classList.remove('open');
            sidebar.classList.remove('active');
        }
    });

    // Rest of your event listeners...
}