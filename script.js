// =============================================
// FLIP CARD BEHAVIOR
//
// When a user clicks a recipe card:
//   - The class "flipped" is added to the card
//   - CSS sees that class and rotates the card 180°
//   - Clicking again removes "flipped" → card flips back
//
// This works for ALL cards on the page automatically,
// so you don't need to touch this file when adding
// new recipe cards in index.html.
// =============================================

document.querySelectorAll('.recipe-card').forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('flipped');
  });
});
