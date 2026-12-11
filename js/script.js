// ============================================================================
// 1. MOBILE NAVIGATION TOGGLE (from original home.html)
//    - Opens and closes #nav-menu when the hamburger button (.menu-toggle) is clicked.
// ============================================================================
const toggleBtn = document.querySelector(".menu-toggle");
const navCollapse = document.getElementById("nav-menu");

toggleBtn.addEventListener("click", () => {
  const isOpen = navCollapse.classList.toggle("open");
  toggleBtn.setAttribute("aria-expanded", String(isOpen));
});


// ============================================================================
// 2. NAVBAR YELLOW HIGHLIGHT ON CLICK & SCROLL (simplified new fix)
//    - Moves the ".active" yellow underline between Home, About, and Services.
// ============================================================================
// Grab each navbar link and button by its id from home.html
const homeLink = document.getElementById("nav-home");
const aboutLink = document.getElementById("nav-about");
const servicesLink = document.getElementById("nav-services");
const locationLink = document.getElementById("nav-location");
const inquireBtn = document.getElementById("nav-inquire");
const brandLogo = document.getElementById("brand-logo");

// Grab each page section by its id so we know where it starts on scroll
const aboutSection = document.getElementById("about");
const servicesSection = document.getElementById("services");
const locationSection = document.getElementById("location");
const inquireSection = document.getElementById("inquire");

// Removes ".active" from all 4 nav links
function clearActiveLinks() {
  homeLink.classList.remove("active");
  aboutLink.classList.remove("active");
  servicesLink.classList.remove("active");
  locationLink.classList.remove("active");
}

// Close mobile menu helper
function closeMobileMenu() {
  navCollapse.classList.remove("open");
  toggleBtn.setAttribute("aria-expanded", "false");
}

// Highlight the clicked nav link
homeLink.addEventListener("click", () => {
  clearActiveLinks();
  homeLink.classList.add("active");
  closeMobileMenu();
});

aboutLink.addEventListener("click", () => {
  clearActiveLinks();
  aboutLink.classList.add("active");
  closeMobileMenu();
});

servicesLink.addEventListener("click", () => {
  clearActiveLinks();
  servicesLink.classList.add("active");
  closeMobileMenu();
});

locationLink.addEventListener("click", () => {
  clearActiveLinks();
  locationLink.classList.add("active");
  closeMobileMenu();
});

brandLogo.addEventListener("click", () => {
  clearActiveLinks();
  homeLink.classList.add("active");
});

inquireBtn.addEventListener("click", () => {
  clearActiveLinks();
  closeMobileMenu();
});

// Update the yellow highlight automatically as you scroll down/up
window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 150;

  clearActiveLinks();

  if (scrollPos >= inquireSection.offsetTop) {
    // Inquire section: no nav link stays highlighted
  } else if (scrollPos >= locationSection.offsetTop) {
    locationLink.classList.add("active");
  } else if (scrollPos >= servicesSection.offsetTop) {
    servicesLink.classList.add("active");
  } else if (scrollPos >= aboutSection.offsetTop) {
    aboutLink.classList.add("active");
  } else {
    homeLink.classList.add("active");
  }
});


// ============================================================================
// 3. SERVICES TIER SWITCHER (from original services.html)
//    - Switches between #regular and #pro plan cards and updates #tierSubtitle.
// ============================================================================
const buttons = document.querySelectorAll('.tab-btn');
const subtitles = {
    regular: "Access to all standard gym facilities and equipment.",
    pro: "Access to professional and specialized gym facilities and equipment."
};

function switchDisplay(tier, clickedBtn) {
    document.querySelectorAll('.plan-container').forEach(group => {
        group.style.display = 'none';
    });
    document.getElementById(tier).style.display = 'flex';

    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    clickedBtn.classList.add('active');

    document.getElementById('tierSubtitle').textContent = subtitles[tier];
}

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const tier = btn.textContent.trim().toLowerCase();
        switchDisplay(tier, btn);
    });
});


// ============================================================================
// 4. INQUIRY FORM HANDLER (from original Inquiry.js)
//    - Shows a confirmation message in #formStatus and resets the form.
// ============================================================================
// Grab the form and the confirmation message paragraph
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

// Run this code when the user clicks "Send Message"
inquiryForm.addEventListener("submit", function (event) {
  // Prevent the page from reloading
  event.preventDefault();

  // Read what the user entered
  const firstName = document.getElementById("firstName").value;
  const topic = document.getElementById("topic").value;
  const location = document.getElementById("location").value;

  // Display a friendly confirmation message
  formStatus.style.display = "block";
  formStatus.textContent =
    "Thank you, " + firstName + "! Your inquiry about " + topic +
    " (" + location + ") has been sent.";

  // Clear the form inputs
  inquiryForm.reset();
});
