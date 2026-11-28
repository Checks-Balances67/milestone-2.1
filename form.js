(() => {
  const form = document.getElementById('contact-form');

  // A keyboard-operable show/hide interaction for the contact-page note.
  const note = document.querySelector('.contact-copy .small-note');
  if (note) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'button note-toggle';
    toggle.textContent = 'Hide form note';
    toggle.setAttribute('aria-expanded', 'true');
    note.before(toggle);

    toggle.addEventListener('click', () => {
      const willShow = note.hidden;
      note.hidden = !willShow;
      toggle.textContent = willShow ? 'Hide form note' : 'Show form note';
      toggle.setAttribute('aria-expanded', String(willShow));
    });
  }

  if (!form) return;

  const controls = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    message: document.getElementById('message')
  };
  const errors = document.getElementById('form-errors');
  const status = document.getElementById('form-status');
  const topicError = document.getElementById('topic-error');

  function clearError(control, messageElement) {
    control.removeAttribute('aria-invalid');
    messageElement.textContent = '';
    messageElement.hidden = true;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const problems = [];
    errors.hidden = true;
    errors.replaceChildren();
    status.textContent = '';

    Object.entries(controls).forEach(([key, control]) => {
      const message = document.getElementById(`${key}-error`);
      clearError(control, message);
      let text = '';
      if (!control.value.trim()) text = 'Please enter your ' + (key === 'name' ? 'name.' : key === 'email' ? 'email address.' : 'message.');
      else if (key === 'email' && !control.validity.valid) text = 'Enter an email address in a valid format.';
      if (text) {
        control.setAttribute('aria-invalid', 'true');
        message.textContent = text;
        message.hidden = false;
        problems.push({ control, text });
      }
    });

    const selectedTopic = form.querySelector('input[name="topic"]:checked');
    topicError.hidden = Boolean(selectedTopic);
    topicError.textContent = selectedTopic ? '' : 'Choose a message topic.';
    if (!selectedTopic) problems.push({ control: document.getElementById('topic-feedback'), text: topicError.textContent });

    if (problems.length) {
      const heading = document.createElement('p');
      heading.textContent = 'Please fix the following ' + (problems.length === 1 ? 'error:' : 'errors:');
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
      errors.focus();
      return;
    }

    status.textContent = 'Your message is ready. This demo does not send or store it.';
    form.reset();
  });

  Object.entries(controls).forEach(([key, control]) => {
    control.addEventListener('input', () => {
      if (control.getAttribute('aria-invalid') === 'true') {
        clearError(control, document.getElementById(`${key}-error`));
        // Remove the stale summary; remaining inline errors stay visible.
        errors.replaceChildren();
        errors.hidden = true;
      }
    });
  });
  form.querySelectorAll('input[name="topic"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      topicError.hidden = true;
      topicError.textContent = '';
      errors.replaceChildren();
      errors.hidden = true;
    });
  });
})();
