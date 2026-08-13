document.addEventListener('DOMContentLoaded', function () {
	// Contact form handler
	const contactForm = document.getElementById('contactForm');
	const contactMsg = document.getElementById('formMsg');

	if (contactForm) {
		contactForm.addEventListener('submit', function (e) {
			e.preventDefault();
			const name = document.getElementById('name').value.trim();
			const email = document.getElementById('email').value.trim();
			const message = document.getElementById('message').value.trim();

			if (!name || !email || !message) {
				contactMsg.classList.remove('text-success');
				contactMsg.classList.add('text-danger');
				contactMsg.textContent = 'Please fill in the required fields.';
				return;
			}

			contactMsg.classList.remove('text-danger');
			contactMsg.classList.add('text-success');
			contactMsg.textContent = 'Sending message...';

			setTimeout(() => {
				contactForm.reset();
				contactMsg.textContent = 'Thanks! Your message has been sent.';
			}, 800);
		});
	}

	// Booking form handler
	const bookingForm = document.getElementById('bookingForm');
	const bookingMsg = document.getElementById('bookingMsg');

	if (bookingForm) {
		bookingForm.addEventListener('submit', function (e) {
			e.preventDefault();
			const name = document.getElementById('b_name').value.trim();
			const email = document.getElementById('b_email').value.trim();
			const destination = document.getElementById('b_destination').value;
			const start = document.getElementById('b_start').value;
			const end = document.getElementById('b_end').value;
			const people = document.getElementById('b_people').value;

			if (!name || !email) {
				if (bookingMsg) {
					bookingMsg.classList.remove('text-success');
					bookingMsg.classList.add('text-danger');
					bookingMsg.textContent = 'Please provide your name and email.';
				}
				return;
			}

			if (bookingMsg) {
				bookingMsg.classList.remove('text-danger');
				bookingMsg.classList.add('text-success');
				bookingMsg.textContent = 'Submitting booking...';
			}

			// Simple validation of dates
			if (start && end && new Date(start) > new Date(end)) {
				if (bookingMsg) {
					bookingMsg.classList.remove('text-success');
					bookingMsg.classList.add('text-danger');
					bookingMsg.textContent = 'End date must be after start date.';
				}
				return;
			}

			// Simulate async submission
			setTimeout(() => {
				bookingForm.reset();
				if (bookingMsg) bookingMsg.textContent = 'Booking request received. We will contact you shortly.';
			}, 900);
		});
	}
});
