<!-- PR title must match the ticket title exactly. See CONTRIBUTING.md. -->

fix/contact-form-spam 

<!-- What did you change, and why? Point the reviewer at anything non-obvious. -->

I added a Honeypot field for bots to fill out and prevent them from progressing through the website. I did timing checks with the submissions and see how it works with the honeypot field. Finally, Made sure Javascript read the code correctly and not get an error immediately following submission

<!-- Screenshots for visual changes, numbers for performance changes, or the behaviour you saw. -->
<img width="1245" height="827" alt="Screenshot 2026-11-30 at 12 34 40 PM" src="https://github.com/user-attachments/assets/95a18995-0eba-4a79-bb34-b94806cc3156" />
<img width="1149" height="620" alt="Screenshot 2026-11-30 at 8 44 46 PM" src="https://github.com/user-attachments/assets/01f019b1-fd79-4aec-a65a-b63edb5c3537" />


<!-- The same screenshots or numbers after your change, so the reviewer can compare. -->

<img width="1149" height="620" alt="Screenshot 2026-11-30 at 8 44 46 PM" src="https://github.com/user-attachments/assets/76106ef1-00f4-4c39-9e5e-765cbb81c6ef" />
<img width="1245" height="827" alt="Screenshot 2026-11-30 at 12 34 40 PM" src="https://github.com/user-attachments/assets/15b12a14-44d9-4389-ab20-94bd58156a26" />

I did timing checks in Dev Tools, did submissions normally and with the Honeypot Field.
<!-- Browsers, screen widths, DevTools measurements, anything you checked by hand. -->
