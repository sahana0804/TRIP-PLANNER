const addTripBtn = document.getElementById('add-trip-btn');
const destinationInput = document.getElementById('destination-input');
const dateInput = document.getElementById('date-input');
const durationInput = document.getElementById('duration-input');
const budgetInput = document.getElementById('budget-input');
const notesInput = document.getElementById('notes-input');
const tripList = document.getElementById('trip-list');

addTripBtn.addEventListener('click', function() {
    const destination = destinationInput.value.trim();
    const date = dateInput.value;
    const duration = durationInput.value.trim();
    const budget = budgetInput.value.trim();
    const notes = notesInput.value.trim();

    if (destination && date && duration && budget) {
        addTrip(destination, date, duration, budget, notes);
        clearInputs();
    } else {
        alert('Please fill out all fields.');
    }
});

function addTrip(destination, date, duration, budget, notes) {
    const tripCard = document.createElement('div');
    tripCard.classList.add('trip-card');

    tripCard.innerHTML = `
    <h3>${destination}</h3>
    <p class="trip-date">Travel Date: ${formatDate(date)}</p>
    <p class="trip-duration">Duration: ${duration} days</p>
    <p class="trip-budget">Budget: $${budget}</p>
    <p class="trip-notes">${notes || 'No additional notes.'}</p>
  `;

    tripList.appendChild(tripCard);
}

function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return new Date(date).toLocaleDateString('en-US', options);
}

function clearInputs() {
    destinationInput.value = '';
    dateInput.value = '';
    durationInput.value = '';
    budgetInput.value = '';
    notesInput.value = '';
}