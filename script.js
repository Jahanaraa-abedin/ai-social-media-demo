/* ==========================================================================
   SocialCraft AI - Interactive Vanilla JavaScript Logic
   Theme: Luxury Short-Form Video Generator Demo (Warm Beige & Coffee Edition)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFAQAccordion();
  initContactForm();
  initViralVideoDemo();
});

/* --------------------------------------------------------------------------
   1. Navbar & Mobile Menu Navigation
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.className = navLinks.classList.contains('show') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   2. Toast Notification System
   -------------------------------------------------------------------------- */
function showToast(message, iconClass = 'fa-solid fa-circle-check') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* --------------------------------------------------------------------------
   3. FAQ Accordion Toggle (Contact Page)
   -------------------------------------------------------------------------- */
function initFAQAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Contact Form Simulation (Contact Page)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Submitting...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> Message Sent!`;
        showToast('Thank you! Your inquiry has been sent.', 'fa-solid fa-paper-plane');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1100);
    }
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Viral Video Generator Logic (demo.html)
   -------------------------------------------------------------------------- */
function initViralVideoDemo() {
  const promptInput = document.getElementById('viralPromptInput');
  const generateBtn = document.getElementById('generateVideoConceptBtn');
  const outputContainer = document.getElementById('viralConceptOutput');
  const templateChips = document.querySelectorAll('.template-chip');
  const durationPills = document.querySelectorAll('.duration-pill');
  const tonePills = document.querySelectorAll('.tone-pill');

  if (!generateBtn || !outputContainer) return;

  let currentDuration = '30 Seconds';
  let currentTone = 'Gen Z Energy';

  // Niche template chips
  templateChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const promptText = chip.getAttribute('data-prompt');
      if (promptText && promptInput) {
        promptInput.value = promptText;
        showToast(`Template loaded: "${chip.innerText}"`, 'fa-solid fa-wand-magic-sparkles');
      }
    });
  });

  // Duration pill clicks
  durationPills.forEach(pill => {
    pill.addEventListener('click', () => {
      durationPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentDuration = pill.innerText;
    });
  });

  // Tone pill clicks
  tonePills.forEach(pill => {
    pill.addEventListener('click', () => {
      tonePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentTone = pill.innerText;
    });
  });

  // Generate Concept Action
  generateBtn.addEventListener('click', () => {
    const userTopic = promptInput?.value.trim() || "3 AI tools that will save you 20 hours of work this week.";

    // Shimmer loading feedback
    generateBtn.disabled = true;
    generateBtn.innerHTML = `<i class="fa-solid fa-bolt fa-spin"></i> Generating realistic AI script...`;

    outputContainer.innerHTML = `
      <div class="viral-concept-card shimmer-box" style="height: 220px;"></div>
      <div class="viral-concept-card shimmer-box" style="height: 320px;"></div>
    `;

    setTimeout(() => {
      generateBtn.disabled = false;
      generateBtn.innerHTML = `<i class="fa-solid fa-bolt"></i> Generate Viral Video Concept`;

      renderViralConcept(userTopic, currentDuration, currentTone);
      showToast('Viral Video Concept & Script generated!', 'fa-solid fa-fire');
    }, 900);
  });
}

/* Helper to render output video concept & script */
function renderViralConcept(topic, duration, tone) {
  const container = document.getElementById('viralConceptOutput');
  if (!container) return;

  // Generate dynamic hook variations based on tone
  const hookDatabase = {
    'Gen Z Energy': [
      `"Stop scrolling if you care about your time. Here's the 1 hack nobody is talking about..."`,
      `"If you're still doing this manually in 2026, you're literally wasting 10 hours a week..."`
    ],
    'Educational & Crisp': [
      `"Here are 3 game-changing insights about ${topic} that top 1% creators use."`,
      `"The exact 3-step formula to master ${topic} in under 60 seconds."`
    ],
    'Cinematic & Dramatic': [
      `"Most creators fail at this for 1 major reason. Here is the hidden truth..."`,
      `"What if I told you that everything you knew about ${topic} was wrong?"`
    ],
    'Storyteller': [
      `"Last week I tested a crazy experiment regarding ${topic}, and the results blew my mind..."`,
      `"I asked 50 top experts about ${topic}. Here is what they secretly revealed..."`
    ]
  };

  const selectedHooks = hookDatabase[tone] || hookDatabase['Gen Z Energy'];
  const hookText = selectedHooks[Math.floor(Math.random() * selectedHooks.length)];
  const viralScore = Math.floor(Math.random() * 7) + 93; // 93% to 99%

  container.innerHTML = `
    <!-- Hook & Viral Potential Header -->
    <div class="viral-concept-card">
      <div class="viral-badge-header">
        <div>
          <span style="font-size: 0.82rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Format & Reach:</span>
          <div style="font-weight: 800; font-size: 1.1rem; color: var(--coffee-dark);">
            <i class="fa-brands fa-tiktok" style="color: var(--badge-tiktok);"></i> TikTok / <i class="fa-brands fa-instagram" style="color: var(--badge-reels);"></i> Reels / <i class="fa-brands fa-youtube" style="color: var(--badge-shorts);"></i> Shorts (${duration})
          </div>
        </div>
        <div class="viral-score-meter">
          <i class="fa-solid fa-fire"></i> Viral Score: <strong>${viralScore}%</strong>
        </div>
      </div>

      <div class="hook-display-box">
        <span style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--coffee-primary); display: block; margin-bottom: 6px;">
          ⚡ Pattern-Interrupt Hook (0 - 3 Seconds)
        </span>
        ${hookText}
      </div>

      <div style="display: flex; gap: 10px;">
        <button id="copyScriptBtn" class="btn btn-primary btn-sm"><i class="fa-regular fa-copy"></i> Copy Full Script</button>
        <button id="saveConceptBtn" class="btn btn-secondary btn-sm"><i class="fa-regular fa-bookmark"></i> Save Concept</button>
      </div>
    </div>

    <!-- Timed Voiceover Script & Visual Shot List -->
    <div class="viral-concept-card">
      <h3 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 16px; font-family: var(--font-heading);">
        <i class="fa-solid fa-clapperboard" style="color: var(--coffee-primary);"></i> Timed Script & Visual Shot List
      </h3>

      <div class="script-timeline-step">
        <div class="step-timestamp">00:00 - 00:03</div>
        <div>
          <span class="step-visual-tag"><i class="fa-solid fa-video"></i> VISUAL CUE: Fast zoom-in on face + bold text overlay</span>
          <div style="color: var(--text-espresso); font-weight: 600;">"${hookText.replace(/"/g, '')}"</div>
        </div>
      </div>

      <div class="script-timeline-step">
        <div class="step-timestamp">00:03 - 00:15</div>
        <div>
          <span class="step-visual-tag"><i class="fa-solid fa-desktop"></i> VISUAL CUE: Screen recording / B-roll demo of ${topic}</span>
          <div style="color: var(--text-espresso);">"Step 1: Focus on the core workflow bottleneck. Instead of spending hours tweaking settings, use autonomous AI logic."</div>
        </div>
      </div>

      <div class="script-timeline-step">
        <div class="step-timestamp">00:15 - 00:30</div>
        <div>
          <span class="step-visual-tag"><i class="fa-solid fa-bullhorn"></i> VISUAL CUE: On-screen arrow pointing to bio link + CTA banner</span>
          <div style="color: var(--text-espresso); font-weight: 600;">"Comment 'AI' below or check the link in bio to try the live generator right now!"</div>
        </div>
      </div>
    </div>

    <!-- Suggested Caption & Hashtags -->
    <div class="viral-concept-card">
      <h4 style="font-size: 1rem; font-weight: 700; margin-bottom: 10px;">Optimized Caption & Hashtags</h4>
      <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 12px;">
        Tested this viral video concept for ${topic}! Save this post so you don't lose it. 🚀
      </p>
      <div style="color: var(--coffee-primary); font-weight: 700; font-size: 0.9rem;">
        #ViralVideos #ContentCreator #AITools #ReelsHack #TikTokGrowth #TechTrends
      </div>
    </div>
  `;

  // Attach button handlers
  document.getElementById('copyScriptBtn')?.addEventListener('click', () => {
    navigator.clipboard.writeText(`HOOK: ${hookText}\n\nTOPIC: ${topic}\n\nCAPTION: Tested this concept for ${topic}! #ViralVideos #ContentCreator`);
    showToast('Copied full script to clipboard!', 'fa-solid fa-clipboard-check');
  });

  document.getElementById('saveConceptBtn')?.addEventListener('click', () => {
    showToast('Saved concept to library!', 'fa-solid fa-bookmark');
  });
}
