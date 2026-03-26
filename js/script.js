const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const filterButtons = Array.from(document.querySelectorAll('.filter-button'));
const emptyState = document.getElementById('projects-empty-state');
const form = document.getElementById('contact-form');
const yearSpan = document.getElementById('current-year');

const initialTheme =
  savedTheme === 'dark' || savedTheme === 'light'
    ? savedTheme
    : root.getAttribute('data-theme') || 'light';

root.setAttribute('data-theme', initialTheme);

function updateThemeButtonLabel() {
  if (!themeToggle) return;

  const isDark = root.getAttribute('data-theme') === 'dark';
  const nextThemeLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  themeToggle.textContent = nextThemeLabel;
  themeToggle.setAttribute('aria-label', nextThemeLabel);
}

if (themeToggle) {
  updateThemeButtonLabel();

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeButtonLabel();
  });
}

function updateProjectVisibility(selectedFilter) {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const categories = (card.dataset.category || '').split(/\s+/).filter(Boolean);
    const matches = selectedFilter === 'all' || categories.includes(selectedFilter);

    card.hidden = !matches;
    card.classList.toggle('is-hidden', !matches);
    card.classList.toggle('is-visible', matches);

    if (matches) {
      visibleCount += 1;
    }
  });

  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }
}

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter || 'all';

      filterButtons.forEach((currentButton) => {
        const isActive = currentButton === button;
        currentButton.classList.toggle('is-active', isActive);
        currentButton.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      updateProjectVisibility(selectedFilter);
    });
  });

  updateProjectVisibility('all');
}

// Smooth scrolling for anchor links with fixed-header offset.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    });

    history.pushState(null, '', targetId);
  });
});

if (form) {
  const formStatus = document.getElementById('form-status');
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (value) => {
        if (!value.trim()) return 'Name is required.';
        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        if (!value.trim()) return 'Email is required.';

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => {
        if (!value.trim()) return 'Message is required.';
        return '';
      },
    },
  };

  function setFieldState(fieldConfig, message) {
    fieldConfig.error.textContent = message;

    const invalid = message.length > 0;
    fieldConfig.input.classList.toggle('invalid', invalid);
    fieldConfig.input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
  }

  function setFormStatus(message, isError = false) {
    if (!formStatus) return;

    formStatus.textContent = message;
    formStatus.style.color = isError ? 'var(--error)' : 'var(--success)';
  }

  function validateField(fieldConfig) {
    const message = fieldConfig.validate(fieldConfig.input.value);
    setFieldState(fieldConfig, message);
    return !message;
  }

  Object.values(fields).forEach((fieldConfig) => {
    fieldConfig.input.addEventListener('input', () => {
      validateField(fieldConfig);
      setFormStatus('');
    });

    fieldConfig.input.addEventListener('blur', () => {
      validateField(fieldConfig);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    setFormStatus('');

    const results = Object.values(fields).map((fieldConfig) => validateField(fieldConfig));
    const isValid = results.every(Boolean);

    if (!isValid) {
      setFormStatus('Please fix the highlighted fields and try again.', true);
      return;
    }

    const submittedName = fields.name.input.value.trim();
    setFormStatus(
      `Thanks, ${submittedName}. Your message looks good and was not submitted because this portfolio has no backend yet.`
    );
    form.reset();

    Object.values(fields).forEach((fieldConfig) => {
      setFieldState(fieldConfig, '');
    });
  });
}

if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
