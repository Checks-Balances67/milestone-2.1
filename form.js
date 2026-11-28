(() => {
  // DOM interaction: show/hide the contact-page note without reloading.
  const note = document.querySelector('.contact-copy .small-note');
  if (note) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'button note-toggle';
    toggle.textContent = 'Hide form note';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-controls', 'contact-form-note');
    note.id = 'contact-form-note';
    note.before(toggle);

    toggle.addEventListener('click', () => {
      const willShow = note.hidden;
      note.hidden = !willShow;
      toggle.textContent = willShow ? 'Hide form note' : 'Show form note';
      toggle.setAttribute('aria-expanded', String(willShow));
    });
  }

  // Bonus interaction: load live repository details from GitHub's public API.
  const contactCopy = document.querySelector('.contact-copy');
  if (contactCopy) {
    const card = document.createElement('article');
    card.className = 'card';
    const heading = document.createElement('h3');
    heading.textContent = 'Live project details';
    const details = document.createElement('p');
    details.setAttribute('role', 'status');
    details.setAttribute('aria-live', 'polite');
    details.textContent = 'Loading live repository details…';
    card.append(heading, details);
    contactCopy.append(card);

    fetch('https://api.github.com/repos/Checks-Balances67/milestone-2.1', {
      headers: { Accept: 'application/vnd.github+json' }
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
        return response.json();
      })
      .then((repository) => {
        details.textContent = `${repository.name}: ${repository.stargazers_count} stars, ${repository.forks_count} forks, and ${repository.open_issues_count} open issues.`;
      })
      .catch(() => {
        details.textContent = 'Live repository details are unavailable right now. Please try again later.';
      });
  }

  const form = document.querySelector('#contact-form');
  if (!form) return;

  const controls = {
    name: document.querySelector('#name'),
    email: document.querySelector('#email'),
    message: document.querySelector('#message')
  };
  const errors = document.querySelector('#form-errors');
  const status = document.querySelector('#form-status');
  const topicError = document.querySelector('#topic-error');
  const topicControl = document.querySelector('#topic-feedback');
  let submitted = false;

  function validateField(key, control) {
    let text = '';
    if (!control.value.trim()) {
      text = `Please enter your ${key === 'name' ? 'name' : key === 'email' ? 'email address' : 'message'}.`;
    } else if (key === 'email' && !control.validity.valid) {
      text = 'Enter an email address in a valid format.';
    }

    const message = document.querySelector(`#${key}-error`);
    control.toggleAttribute('aria-invalid', Boolean(text));
    if (text) control.setAttribute('aria-invalid', 'true');
    message.textContent = text;
    message.hidden = !text;
    return text;
  }

  function renderErrorSummary(problems, moveFocus = false) {
    errors.replaceChildren();
    if (!problems.length) {
      errors.hidden = true;
      return;
    }

    const heading = document.createElement('p');
    heading.textContent = `Please fix the following ${problems.length === 1 ? 'error:' : 'errors:'}`;
    const list = document.createElement('ul');
    problems.forEach(({ control, text }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${control.id}`;
      link.textContent = text;
      item.append(link);
      list.append(item);
    });
    errors.append(heading, list);
    errors.hidden = false;
    if (moveFocus) errors.focus();
  }

  function collectProblems() {
    const problems = [];
    Object.entries(controls).forEach(([key, control]) => {
      const text = validateField(key, control);
      if (text) problems.push({ control, text });
    });

    const selectedTopic = form.querySelector('input[name="topic"]:checked');
    topicError.textContent = selectedTopic ? '' : 'Choose a message topic.';
    topicError.hidden = Boolean(selectedTopic);
    if (!selectedTopic) problems.push({ control: topicControl, text: topicError.textContent });
    return problems;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitted = true;
    status.textContent = '';
    const problems = collectProblems();
    if (problems.length) {
      renderErrorSummary(problems, true);
      return;
    }

    renderErrorSummary([]);
    status.textContent = 'Your message is ready. This demo does not send or store it.';
    form.reset();
    submitted = false;
  });

  Object.entries(controls).forEach(([key, control]) => {
    control.addEventListener('input', () => {
      if (!submitted) return;
      // Keep errors until the field is actually corrected, then update both
      // its inline message and the accessible summary.
      renderErrorSummary(collectProblems());
    });
  });

  form.querySelectorAll('input[name="topic"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (submitted) renderErrorSummary(collectProblems());
    });
  });
})();
