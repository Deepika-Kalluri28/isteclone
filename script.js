// Basic hamburger toggle and mobile nav behavior (vanilla JS)
document.addEventListener('DOMContentLoaded', function () {
	const hamburger = document.getElementById('hamburger');
	const navMenu = document.getElementById('nav-menu');

	if (!hamburger || !navMenu) return;

	hamburger.addEventListener('click', function () {
		hamburger.classList.toggle('open');
		navMenu.classList.toggle('active');
	});

	// Close mobile menu when a link is clicked
	navMenu.querySelectorAll('a').forEach(link => {
		link.addEventListener('click', function () {
			if (navMenu.classList.contains('active')) {
				navMenu.classList.remove('active');
				hamburger.classList.remove('open');
			}
		});
	});

	// Ensure menu resets on window resize
	window.addEventListener('resize', function () {
		if (window.innerWidth > 768) {
			navMenu.classList.remove('active');
			hamburger.classList.remove('open');
		}
	});
});


	// Auto-scroll sponsors slider
	(function () {
		document.addEventListener('DOMContentLoaded', function () {
			const slider = document.querySelector('.sponser-slider');
			const tracker = document.querySelector('.sponser-tracker, .sponser-track');
			if (!slider || !tracker) return;

			// Duplicate items once to create a seamless loop
			const children = Array.from(tracker.children);
			if (children.length === 0) return;
			children.forEach(child => tracker.appendChild(child.cloneNode(true)));

			// animation state
			let px = 0;
			const speed = 0.5; // pixels per frame, adjust for faster/slower
			let running = true;

			// Respect user preference for reduced motion
			const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			if (prefersReduced) return;

			// ensure tracker has transform-origin and layout we expect
			tracker.style.willChange = 'transform';
			tracker.style.display = 'flex';
			tracker.style.flexWrap = 'nowrap';

			function step() {
				if (running) {
					px += speed;
					if (px >= tracker.scrollWidth / 2) px = 0; // reset when half (we duplicated)
					tracker.style.transform = `translateX(${-px}px)`;
				}
				requestAnimationFrame(step);
			}

			// Pause on hover or focus for accessibility
			slider.addEventListener('mouseenter', () => running = false);
			slider.addEventListener('mouseleave', () => running = true);
			slider.addEventListener('focusin', () => running = false);
			slider.addEventListener('focusout', () => running = true);

			requestAnimationFrame(step);
		});
	})();



