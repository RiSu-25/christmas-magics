const card = document.getElementById('christmasCard');
const moreMagic = document.getElementById('moreMagic');

// Flip the card when clicked
card.addEventListener('click', () => {
  card.classList.toggle('is-flipped');
});

// Go to next page when "more magic" is clicked
moreMagic.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent flipping when clicking this
  window.location.href = 'finale.html';
});

