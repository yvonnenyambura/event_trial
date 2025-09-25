const toggleBtn = document.querySelector('.toggle-btn');
const sidebar = document.querySelector('.sidebar');
const navLinks = document.querySelectorAll('.nav-links a');
const headerTitle = document.querySelector('header h1');
const contentText = document.querySelector('.content p');
const searchBar = document.getElementById('searchBar');
const searchBtn = document.getElementById('searchBtn');

// Sidebar toggle
toggleBtn.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// Active link highlight + update content
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navLinks.forEach(item => item.classList.remove('active')); 
    link.classList.add('active'); 

    const text = link.querySelector('span') 
      ? link.querySelector('span').textContent 
      : link.textContent;

    headerTitle.textContent = text;
    contentText.textContent = `Welcome to your ${text} page. Here you can manage ${text.toLowerCase()}.`;
  });
});

// Search functionality
searchBtn.addEventListener('click', () => {
  const query = searchBar.value.toLowerCase();
  if (query) {
    contentText.textContent = `You searched for "${query}". (Here we can load matching results from your site.)`;
  } else {
    contentText.textContent = "Please enter something to search.";
  }
});

