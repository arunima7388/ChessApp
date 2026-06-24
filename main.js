/* ============================================
   CHESS PROJECT — Shared JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----- Mobile Nav Toggle ----- */
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      // animate hamburger
      const spans = toggle.querySelectorAll('span');
      if (mobileNav.classList.contains('open')) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // close when a link is clicked
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  /* ----- Active Nav Link ----- */
  const page = window.location.pathname.split('/').pop() || 'chess.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href === page) a.classList.add('active');
  });

  /* ----- Smooth scroll for anchor links ----- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ----- Fade-in on scroll ----- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.content-section, .card, .piece-card, .media-center').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  /* ----- Chess board builder utility ----- */
  // Builds any .js-board element into a styled board
  // Usage: <div class="js-board chess-board-wrap" data-position="start"></div>
  const buildBoard = (wrap) => {
    const INIT = [
      ['♜','♞','♝','♛','♚','♝','♞','♜'],
      ['♟','♟','♟','♟','♟','♟','♟','♟'],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['♙','♙','♙','♙','♙','♙','♙','♙'],
      ['♖','♘','♗','♕','♔','♗','♘','♖'],
    ];
    const board = document.createElement('div');
    board.className = 'chess-board';

    const ranks = ['8','7','6','5','4','3','2','1'];
    const files = ['a','b','c','d','e','f','g','h'];

    // corner
    const corner = document.createElement('div');
    corner.className = 'board-corner';
    board.appendChild(corner);

    // file labels top
    files.forEach(f => {
      const lbl = document.createElement('div');
      lbl.className = 'board-file-label';
      lbl.textContent = f;
      board.appendChild(lbl);
    });

    ranks.forEach((rank, ri) => {
      const rankLbl = document.createElement('div');
      rankLbl.className = 'board-rank-label';
      rankLbl.textContent = rank;
      board.appendChild(rankLbl);

      for (let fi = 0; fi < 8; fi++) {
        const sq = document.createElement('div');
        const isLight = (ri + fi) % 2 === 0;
        sq.className = `sq ${isLight ? 'light' : 'dark'}`;
        sq.textContent = INIT[ri][fi];
        board.appendChild(sq);
      }
    });

    wrap.innerHTML = '';
    wrap.appendChild(board);
  };

  document.querySelectorAll('.js-board').forEach(buildBoard);

});
