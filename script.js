// --- State & Data ---
const YOUTUBE_API_KEY = 'AIzaSyA3q9bLbaM30zykQJuLVKorQe5TIf4GKOE';
let currentUser = JSON.parse(localStorage.getItem('edu_current_user')) || null;
const allUsers = JSON.parse(localStorage.getItem('edu_users')) || [];
let isDarkMode = localStorage.getItem('edu_dark_mode') === 'true';

const VIDEO_DATA = [
    { id: 'X3paOPrvUvI', title: 'Essence of Calculus - Chapter 1', subject: 'Math', thumb: 'https://img.youtube.com/vi/X3paOPrvUvI/maxresdefault.jpg' },
    { id: 'fNk_zzaMoSs', title: 'The Map of Mathematics', subject: 'Math', thumb: 'https://img.youtube.com/vi/fNk_zzaMoSs/maxresdefault.jpg' },
    { id: 'h64V_OaeVnk', title: 'The Immune System Explained', subject: 'Science', thumb: 'https://img.youtube.com/vi/h64V_OaeVnk/maxresdefault.jpg' },
    { id: 'dQw4w9WgXcQ', title: 'Physics in a Nutshell', subject: 'Physics', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg' },
    { id: 'JvS2arZatBY', title: 'Chemistry: The Central Science', subject: 'Chemistry', thumb: 'https://img.youtube.com/vi/JvS2arZatBY/maxresdefault.jpg' },
    { id: 'dIukWav8ovU', title: 'How The Economic Machine Works', subject: 'Economics', thumb: 'https://img.youtube.com/vi/dIukWav8ovU/maxresdefault.jpg' },
    { id: 'W6NZfCO5SIk', title: 'JavaScript for Beginners - Full Course', subject: 'Programming', thumb: 'https://img.youtube.com/vi/W6NZfCO5SIk/maxresdefault.jpg' },
    { id: 'y881t8ilMyc', title: 'HTML & CSS Crash Course', subject: 'Programming', thumb: 'https://img.youtube.com/vi/y881t8ilMyc/maxresdefault.jpg' },
    { id: '8dWL3wF_OMw', title: '15 Things You Didn\'t Know About Space', subject: 'General Knowledge', thumb: 'https://img.youtube.com/vi/8dWL3wF_OMw/maxresdefault.jpg' },
    { id: 'R9OC6UMRbcE', title: 'Basic Accounting Concepts', subject: 'Commerce', thumb: 'https://img.youtube.com/vi/R9OC6UMRbcE/maxresdefault.jpg' }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    hideLoader();

    if (currentUser) {
        if (!currentUser.setupComplete) {
            navigateTo('setup');
        } else {
            navigateTo('dashboard');
            renderDashboard();
        }
    } else {
        navigateTo('landing');
    }
});

function hideLoader() {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);
}

function showLoader() {
    const loader = document.getElementById('loader');
    loader.style.display = 'flex';
    loader.style.opacity = '1';
}

// --- Navigation ---
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(`page-${pageId}`);
    targetPage.classList.add('active');
    window.scrollTo(0, 0);

    const userActions = document.getElementById('nav-user-actions');
    if (userActions) {
        userActions.style.display = pageId === 'dashboard' ? 'flex' : 'none';
    }

    if (typeof animatePageTransition === 'function') {
        animatePageTransition(pageId);
    }
}

function toggleAuth(showLogin) {
    document.getElementById('signup-card').style.display = showLogin ? 'none' : 'block';
    document.getElementById('login-card').style.display = showLogin ? 'block' : 'none';

    if (window.motionAnimate) {
        const targetId = showLogin ? '#login-card' : '#signup-card';
        window.motionAnimate(targetId, { x: [-30, 0], opacity: [0, 1] }, { duration: 0.4, easing: [0.22, 1, 0.36, 1] });
    }
}

// --- Theme Management ---
function toggleTheme() {
    isDarkMode = !isDarkMode;
    localStorage.setItem('edu_dark_mode', isDarkMode);
    applyTheme();
}

function applyTheme() {
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}

// --- Auth Operations ---
function handleSignup() {
    const name = document.getElementById('su-name').value;
    const email = document.getElementById('su-email').value;
    const pass = document.getElementById('su-pass').value;

    if (!name || !email || !pass) return alert('Please fill all fields');

    const userExists = allUsers.find(u => u.email === email);
    if (userExists) return alert('Email already registered');

    const newUser = { name, email, pass, setupComplete: false };
    allUsers.push(newUser);
    localStorage.setItem('edu_users', JSON.stringify(allUsers));
    
    currentUser = newUser;
    localStorage.setItem('edu_current_user', JSON.stringify(currentUser));
    
    navigateTo('setup');
}

function handleLogin() {
    const email = document.getElementById('li-email').value;
    const pass = document.getElementById('li-pass').value;

    const user = allUsers.find(u => u.email === email && u.pass === pass);
    if (!user) return alert('Invalid credentials');

    currentUser = user;
    localStorage.setItem('edu_current_user', JSON.stringify(currentUser));

    if (!user.setupComplete) {
        navigateTo('setup');
    } else {
        navigateTo('dashboard');
        renderDashboard();
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('edu_current_user');
    location.reload();
}

// --- Setup & Profile ---
function saveSetup() {
    const role = document.getElementById('setup-role').value;
    const level = document.getElementById('setup-level').value;
    const className = document.getElementById('setup-class').value;
    const school = document.getElementById('setup-school').value;
    const subjects = Array.from(document.querySelectorAll('input[name="subject"]:checked')).map(cb => cb.value);

    if (subjects.length === 0) return alert('Please select at least one subject');

    currentUser.role = role;
    currentUser.level = level;
    currentUser.className = className;
    currentUser.school = school;
    currentUser.subjects = subjects;
    currentUser.setupComplete = true;

    // Update in allUsers array too
    const index = allUsers.findIndex(u => u.email === currentUser.email);
    allUsers[index] = currentUser;
    localStorage.setItem('edu_users', JSON.stringify(allUsers));
    localStorage.setItem('edu_current_user', JSON.stringify(currentUser));

    navigateTo('dashboard');
    renderDashboard();
}

function renderDashboard() {
    renderVideos();
    renderProfile();
}

function switchTab(tabId) {
    document.getElementById('tab-explore').style.display = tabId === 'explore' ? 'block' : 'none';
    document.getElementById('tab-profile').style.display = tabId === 'profile' ? 'block' : 'none';
    
    document.querySelectorAll('.nav-tab').forEach(item => {
        if(item.dataset.tab) {
            item.classList.toggle('active', item.dataset.tab === tabId);
        }
    });
}

function renderProfile() {
    document.getElementById('profile-name').innerText = currentUser.name;
    document.getElementById('profile-role').innerText = currentUser.role;
    document.getElementById('profile-school').innerText = currentUser.school;
    document.getElementById('profile-initial').innerText = currentUser.name[0].toUpperCase();
    document.getElementById('disp-level').innerText = currentUser.level;
    document.getElementById('disp-class').innerText = currentUser.className;

    const subjectContainer = document.getElementById('disp-subjects');
    subjectContainer.innerHTML = currentUser.subjects.map(s => `
        <span class="btn glass" style="cursor: default; font-size: 12px; padding: 5px 15px;">${s}</span>
    `).join('');
}

function editProfile() {
    // Fill setup form with current details
    document.getElementById('setup-role').value = currentUser.role;
    document.getElementById('setup-level').value = currentUser.level;
    document.getElementById('setup-class').value = currentUser.className;
    document.getElementById('setup-school').value = currentUser.school;

    // Check subjects
    document.querySelectorAll('input[name="subject"]').forEach(cb => {
        cb.checked = currentUser.subjects.includes(cb.value);
    });

    navigateTo('setup');
}

// --- Video Engine ---
async function renderVideos() {
    const grid = document.getElementById('video-grid');
    const heading = document.querySelector('#tab-explore h2');
    if (heading) heading.innerText = 'Recommended for You';

    if (!currentUser || !currentUser.subjects || currentUser.subjects.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: gray; padding: 40px;">No subjects selected. Please update your profile.</p>';
        return;
    }

    const defaultQuery = currentUser.subjects.join(' OR ');
    await renderYouTubeVideos(defaultQuery);
}

async function handleSearch() {
    const query = document.getElementById('video-search').value.trim();
    if (!query) {
        renderVideos();
        return;
    }
    
    const heading = document.querySelector('#tab-explore h2');
    if (heading) heading.innerText = 'Search Results';
    
    await renderYouTubeVideos(query);
}

async function renderYouTubeVideos(query) {
    const grid = document.getElementById('video-grid');
    grid.innerHTML = '<div style="margin: 40px auto; grid-column: 1/-1; display: flex; justify-content: center;"><div class="spinner"></div></div>';

    try {
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=24&videoDefinition=high&order=viewCount&videoDuration=long&q=${encodeURIComponent(query + ' fully animated')}&type=video&key=${YOUTUBE_API_KEY}`);
        const data = await response.json();
        
        grid.innerHTML = '';
        
        if (data.error) {
            console.error('YouTube API Error:', data.error);
            if (data.error.code === 403) {
                grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: red; padding: 40px;">API Quota Limit Exceeded. Please try again tomorrow or use a different API key.</p>';
            } else {
                grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: red; padding: 40px;">Error: ${data.error.message}</p>`;
            }
            return;
        }

        if (data.items && data.items.length > 0) {
            data.items.forEach(item => {
                const videoId = item.id.videoId;
                if (!videoId) return; 
                const title = item.snippet.title;
                const channelTitle = item.snippet.channelTitle;
                
                // Safely get highest quality thumbnail available
                const thumbData = item.snippet.thumbnails || {};
                const thumb = (thumbData.maxres && thumbData.maxres.url) ? thumbData.maxres.url : 
                              ((thumbData.high && thumbData.high.url) ? thumbData.high.url : `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
                
                const card = document.createElement('div');
                card.className = 'video-card glass';
                card.innerHTML = `
                    <div class="video-thumb" style="background-image: url('${thumb}')">
                        <div class="play-overlay">
                            <span style="font-size: 3rem; color: white;">▶</span>
                        </div>
                    </div>
                    <div class="video-info">
                        <h3>${title}</h3>
                        <p style="font-size: 12px; color: var(--primary); font-weight: 500;">${channelTitle}</p>
                    </div>
                `;
                card.onclick = () => openModal(videoId);
                grid.appendChild(card);
            });
            
            if (window.motionAnimate) {
                window.motionAnimate('.video-card', 
                    { opacity: [0, 1], scale: [0.8, 1], y: [30, 0] }, 
                    { delay: window.motionStagger(0.08), duration: 0.5, easing: [0.22, 1, 0.36, 1] }
                );
            }
        } else {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: gray; padding: 40px;">No animated videos found for this search.</p>';
        }
        
    } catch (error) {
        console.error('Error fetching YouTube videos:', error);
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: red; padding: 40px;">Error fetching videos. Please try again.</p>';
    }
}

// --- Auto-Suggestions Engine (Amazon Style) ---
let searchTimeout;

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('video-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            const dropdown = document.getElementById('search-suggestions');
            
            if (!query) {
                dropdown.style.display = 'none';
                return;
            }

            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                fetchSuggestions(query);
            }, 300); // 300ms debounce
        });

        // Show suggestions again if input clicked
        searchInput.addEventListener('focus', (e) => {
            if (e.target.value.trim() && document.getElementById('search-suggestions').innerHTML.trim() !== '') {
                document.getElementById('search-suggestions').style.display = 'flex';
            }
        });
    }

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('search-suggestions');
        const input = document.getElementById('video-search');
        if (dropdown && !dropdown.contains(e.target) && e.target !== input) {
            dropdown.style.display = 'none';
        }
    });
});

function fetchSuggestions(query) {
    const script = document.createElement('script');
    // Using YouTube suggest API via JSONP
    script.src = `https://suggestqueries.google.com/complete/search?client=youtube&ds=yt&q=${encodeURIComponent(query)}&jsonp=handleYouTubeSuggestions`;
    document.body.appendChild(script);
    script.onload = () => document.body.removeChild(script);
}

window.handleYouTubeSuggestions = function(data) {
    // API might return array of strings or array of arrays
    const suggestions = data[1].map(item => Array.isArray(item) ? item[0] : item).slice(0, 6);
    const dropdown = document.getElementById('search-suggestions');
    
    if (suggestions.length === 0) {
        dropdown.style.display = 'none';
        return;
    }

    dropdown.innerHTML = suggestions.map(s => `
        <div class="suggestion-item" onclick="selectSuggestion('${s.replace(/'/g, "\\'")}')">
            <span style="opacity: 0.5;">🔍</span> ${s}
        </div>
    `).join('');
    
    dropdown.style.display = 'flex';
    if (window.motionAnimate) {
        window.motionAnimate('#search-suggestions', { opacity: [0, 1], y: [-10, 0] }, { duration: 0.3 });
    }
};

window.selectSuggestion = function(query) {
    document.getElementById('video-search').value = query;
    document.getElementById('search-suggestions').style.display = 'none';
    handleSearch();
};

// --- Modal Engine ---
function openModal(videoId) {
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('video-frame');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    if (window.motionAnimate) {
        window.motionAnimate('.modal-content', { scale: [0.8, 1], opacity: [0, 1] }, { duration: 0.4, easing: [0.22, 1, 0.36, 1] });
    }
}

function closeModal(e) {
    if (e && e.target !== document.getElementById('video-modal') && !e.target.classList.contains('close-modal')) return;
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('video-frame');
    
    if (window.motionAnimate) {
        window.motionAnimate('.modal-content', { scale: [1, 0.8], opacity: [1, 0] }, { duration: 0.3 }).finished.then(() => {
            iframe.src = '';
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    } else {
        iframe.src = '';
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// --- Framer Motion (Vanilla) Utilities ---
window.motionAnimate = null;
window.motionStagger = null;

import("https://esm.sh/motion").then(module => {
    window.motionAnimate = module.animate;
    window.motionStagger = module.stagger;

    // Initial Navbar & Loader animation
    window.motionAnimate(".navbar", { y: [-50, 0], opacity: [0, 1] }, { duration: 0.8, easing: [0.22, 1, 0.36, 1] });
    window.motionAnimate(".brand span", { rotate: [0, 15, -10, 0] }, { duration: 0.6, delay: 0.5, repeat: Infinity, repeatDelay: 3 });

    const activePage = document.querySelector('.page.active');
    if (activePage) {
        animatePageTransition(activePage.id.replace('page-', ''));
    }
});

function animatePageTransition(pageId) {
    if (!window.motionAnimate) return;
    
    if (pageId === 'landing' || pageId === 'auth' || pageId === 'setup') {
        window.motionAnimate(`#page-${pageId} .auth-card`, 
            { y: [40, 0], opacity: [0, 1], scale: [0.95, 1] }, 
            { duration: 0.6, easing: [0.22, 1, 0.36, 1] }
        );
    }
    
    if (pageId === 'dashboard') {
        window.motionAnimate(".main-content", { y: [30, 0], opacity: [0, 1] }, { duration: 0.6, delay: 0.2 });
        window.motionAnimate("#nav-user-actions", { y: [-20, 0], opacity: [0, 1] }, { duration: 0.6 });
    }
}