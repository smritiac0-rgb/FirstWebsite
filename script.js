// Susmita Fitness Gym - Interactive Functionality

const CLASSES = [
  {
    day: 'mon',
    dayLabel: 'Monday',
    time: '06:30 AM – 07:30 AM',
    title: 'Barbell Foundations',
    description: 'Squat, bench, and hinge mechanics with progressive load tracking.',
    coach: 'Susmita Sharma',
    spots: '4 spots left'
  },
  {
    day: 'mon',
    dayLabel: 'Monday',
    time: '06:00 PM – 06:45 PM',
    title: 'Turf HIIT Engine',
    description: 'Sled sprints, kettlebell swings, and high-output cardio intervals.',
    coach: 'Aarav Verma',
    spots: '6 spots left'
  },
  {
    day: 'tue',
    dayLabel: 'Tuesday',
    time: '07:00 AM – 07:50 AM',
    title: 'Mobility & Core Reset',
    description: 'Thoracic mobility, hip openers, and deep core stabilization.',
    coach: 'Maya Thapa',
    spots: '8 spots left'
  },
  {
    day: 'tue',
    dayLabel: 'Tuesday',
    time: '06:30 PM – 07:30 PM',
    title: 'Upper Body Hypertrophy',
    description: 'Controlled tempo pressing, pulling, and accessory isolation work.',
    coach: 'Susmita Sharma',
    spots: '5 spots left'
  },
  {
    day: 'wed',
    dayLabel: 'Wednesday',
    time: '06:30 AM – 07:15 AM',
    title: 'Metabolic Circuit',
    description: 'Rowers, battle ropes, and functional conditioning circuits.',
    coach: 'Aarav Verma',
    spots: '7 spots left'
  },
  {
    day: 'wed',
    dayLabel: 'Wednesday',
    time: '07:00 PM – 07:50 PM',
    title: 'Athletic Yoga Flow',
    description: 'Breath-led flow designed to decompress tight muscles mid-week.',
    coach: 'Maya Thapa',
    spots: '9 spots left'
  },
  {
    day: 'thu',
    dayLabel: 'Thursday',
    time: '06:30 AM – 07:30 AM',
    title: 'Lower Body Power',
    description: 'Deadlift variations, split squats, and posterior-chain strength.',
    coach: 'Susmita Sharma',
    spots: '3 spots left'
  },
  {
    day: 'fri',
    dayLabel: 'Friday',
    time: '05:30 PM – 06:20 PM',
    title: 'Friday Team Conditioning',
    description: 'Partner turf challenges, assault bike relays, and core finishers.',
    coach: 'Aarav Verma',
    spots: '5 spots left'
  },
  {
    day: 'sat',
    dayLabel: 'Saturday',
    time: '08:30 AM – 09:30 AM',
    title: 'Weekend Lift & Stretch',
    description: 'Full-body strength session followed by 15 minutes of guided recovery.',
    coach: 'Susmita & Maya',
    spots: '4 spots left'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Set current copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Navbar scroll state
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Render & Filter Schedule
  const scheduleGrid = document.getElementById('scheduleGrid');
  const dayButtons = document.querySelectorAll('.day-btn');

  function renderSchedule(filterDay) {
    if (!scheduleGrid) return;
    const items =
      filterDay === 'all'
        ? CLASSES
        : CLASSES.filter((cls) => cls.day === filterDay);

    scheduleGrid.innerHTML = items
      .map(
        (cls) => `
        <article class="class-slot">
          <span class="class-time">${cls.dayLabel} &bull; ${cls.time}</span>
          <h4>${cls.title}</h4>
          <p>${cls.description}</p>
          <div class="class-footer">
            <span>Coach: ${cls.coach}</span>
            <span>${cls.spots}</span>
          </div>
        </article>
      `
      )
      .join('');
  }

  renderSchedule('all');

  dayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dayButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule(btn.dataset.day || 'all');
    });
  });

  // Billing Cycle Toggle (Monthly / Annual)
  const billingBtns = document.querySelectorAll('.billing-option');
  const planAmounts = document.querySelectorAll('.plan-amount');
  const planSelect = document.getElementById('planInterest');

  function updatePlanOptionLabels(mode) {
    if (!planSelect) return;
    const labels =
      mode === 'annual'
        ? {
            'Essential Floor': 'Essential Floor ($31/mo annual)',
            'Performance Pro': 'Performance Pro ($55/mo annual)',
            'Elite Coaching': 'Elite Coaching ($119/mo annual)'
          }
        : {
            'Essential Floor': 'Essential Floor ($39/mo)',
            'Performance Pro': 'Performance Pro ($69/mo)',
            'Elite Coaching': 'Elite Coaching ($149/mo)'
          };

    Array.from(planSelect.options).forEach((opt) => {
      if (labels[opt.value]) {
        opt.textContent = labels[opt.value];
      }
    });
  }

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      planAmounts.forEach((el) => {
        const nextVal = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
        if (nextVal) el.textContent = nextVal;
      });

      updatePlanOptionLabels(mode);
    });
  });

  // Plan Selection -> Scroll to Form & Pre-fill
  const planButtons = document.querySelectorAll('.choose-plan-btn');
  const joinSection = document.getElementById('join');

  planButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenPlan = btn.dataset.plan;
      if (planSelect && chosenPlan) {
        planSelect.value = chosenPlan;
      }
      if (joinSection) {
        joinSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameInput = document.getElementById('fullName');
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 450);
      }
    });
  });

  // Trial Booking Form Submission
  const trialForm = document.getElementById('trialForm');
  const formStatus = document.getElementById('formStatus');

  if (trialForm && formStatus) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const plan = document.getElementById('planInterest').value;
      const goal = document.getElementById('goal').value;

      formStatus.className = 'form-status success';
      formStatus.textContent = `Welcome to Susmita Fitness Gym, ${name}! Your request for "${plan}" (${goal}) is confirmed. Our front desk will contact you shortly to schedule your first session.`;
      trialForm.reset();
    });
  }

  // Reveal on Scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
});
