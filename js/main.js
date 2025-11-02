document.addEventListener("DOMContentLoaded", () => {
  // Loading Screen Handler
  const loadingScreen = document.getElementById("loading-screen");
  const mainContent = document.getElementById("main-content");
  const joinButton = document.getElementById("join-button");

  joinButton.addEventListener("click", () => {
    loadingScreen.style.opacity = "0";
    mainContent.classList.remove("hidden");
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  });

  // Navigation
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll(".section");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.querySelector(".nav-links");

  // mobile nav toggle
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      navLinksContainer.classList.toggle("open");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);

      // close mobile nav when link clicked
      if (navLinksContainer && navLinksContainer.classList.contains("open")) {
        navLinksContainer.classList.remove("open");
      }

      // Update active states
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      sections.forEach((section) => {
        section.classList.remove("active");
        if (section.id === targetId) {
          section.classList.add("active");
        }
      });
    });
  });

  // Staff rendering moved to staff/staff.js (loads staff/staff-data.js)

  // Populate Announcements Section
  const announcementsContainer = document.querySelector(
    ".announcements-container"
  );
  announcements.forEach((announcement) => {
    const announcementCard = document.createElement("div");
    announcementCard.className = "card announcement-card";
    announcementCard.innerHTML = `
            <h3>${announcement.title}</h3>
            <p>${announcement.content}</p>
            <div class="announcement-meta">
                <span>${announcement.date}</span>
                <span>${announcement.author}</span>
            </div>
        `;
    announcementsContainer.appendChild(announcementCard);
  });

  // Populate Events Section
  const eventsContainer = document.querySelector(".events-container");
  events.forEach((event) => {
    const eventCard = document.createElement("div");
    eventCard.className = "card event-card";
    eventCard.innerHTML = `
            <h3>${event.title}</h3>
            <p>${event.description}</p>
            <div class="event-meta">
                <span><i class="far fa-calendar"></i> ${event.date}</span>
                <span><i class="far fa-clock"></i> ${event.time}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
            </div>
        `;
    eventsContainer.appendChild(eventCard);
  });

  // Populate Links Section
  const linksContainer = document.querySelector(".links-container");
  links.forEach((link) => {
    const linkCard = document.createElement("div");
    linkCard.className = "card link-card";
    linkCard.innerHTML = `
            <i class="${link.icon}"></i>
            <h3>${link.title}</h3>
            <a href="${link.url}" target="_blank" class="join-button">Visit</a>
        `;
    linksContainer.appendChild(linkCard);
  });
});
