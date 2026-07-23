// Main JavaScript file for Pallkhi Restaurant Website

document.addEventListener('DOMContentLoaded', () => {

  // Dishes Carousel Horizontal Scroll Controls
  const dishesGrid = document.getElementById('dishesGrid');
  const dishPrev = document.getElementById('dishPrev');
  const dishNext = document.getElementById('dishNext');

  if (dishesGrid && dishPrev && dishNext) {
    const scrollAmount = 240;

    dishPrev.addEventListener('click', () => {
      dishesGrid.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    });

    dishNext.addEventListener('click', () => {
      dishesGrid.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });
  }

  // 1. Table Reservation Modal Handling
  const modalOverlay = document.getElementById('reservationModal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('modalClose');
  const reservationForm = document.getElementById('reservationForm');

  if (modalOverlay) {
    openModalBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
      });
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your table reservation request has been received. Pallkhi Restaurant will contact you shortly.');
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
      reservationForm.reset();
    });
  }

  // Header Scroll & Active Link Effect
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});
