// Mobile Navigation Toggle & Active Link Highlight
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when a nav link is tapped
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Copy Fundraising Link Helper
const copyBtn = document.getElementById('copyLinkBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const url = copyBtn.getAttribute('data-copy') || 'https://p2c.com/causes/jesus-for-the-garifunas';
    const originalText = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(url);
      copyBtn.textContent = 'Link Copied!';
    } catch {
      copyBtn.textContent = 'p2c.com/causes/jesus-for-the-garifunas';
    }
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 2200);
  });
}

// Active nav link tracking on scroll (defaults cleanly to Home at top)
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function updateActiveNav() {
  if (!sections.length || !navAnchors.length) return;
  let currentId = sections[0].id;
  const scrollPos = window.scrollY + 120;

  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) {
      currentId = sec.id;
    }
  }

  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// Smart Click-to-Play YouTube Facade (prevents Error 153 on local file:// and speeds up mobile loading)
document.querySelectorAll('.yt-facade').forEach((btn) => {
  btn.addEventListener('click', () => {
    const videoId = btn.getAttribute('data-video-id');
    const title = btn.getAttribute('data-video-title') || 'YouTube Video';
    if (!videoId) return;

    // YouTube requires an HTTP/HTTPS Referer header for inline embeds (otherwise shows Error 153).
    // On http:// or https:// (like GitHub Pages), load the live inline player; on local file://, open YouTube cleanly.
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
    } else {
      window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
    }
  });
});
