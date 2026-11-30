const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
let loadedAt = Date.now()

const express = require('express');
const app = express();

// 1. Add middleware to parse incoming JSON and URL-encoded form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Create a POST route to receive the data
app.post('/submit', (req, res) => {
  const website = req.body.website;

  if (!website) {
    return res.status(400).json({ error: 'Website is required' });
  }

  console.log('Received website:', website);
  res.status(200).json({ message: 'Success', website });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.formStartedAt = loadedAt;

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});

