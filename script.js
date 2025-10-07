function addReview(movieId) {
  const movieDiv = document.getElementById(movieId);
  const textarea = movieDiv.querySelector('textarea');
  const text = textarea.value.trim();
  if (text) {
    const reviewsDiv = document.getElementById('reviews-' + movieId);
    const p = document.createElement('p');
    p.textContent = text;
    reviewsDiv.appendChild(p);
    textarea.value = '';
  } else {
    alert('Please write something first!');
  }
}
