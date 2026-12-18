// Table booking API for the Little Lemon capstone project.
// The same functions are provided by the script included in
// public/index.html (https://raw.githubusercontent.com/courseraap/capstone/main/api.js).
// They are re-implemented here so the app (and its unit tests) can
// import them as a module instead of relying on a global.

const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

// Returns the list of bookable times for a given date, for example
// ["17:00", "17:30", ...]. The pseudo-random selection is seeded by
// the day of the month, so the same date always returns the same times.
const fetchAPI = function (date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(i + ":00");
    }
    if (random() < 0.5) {
      result.push(i + ":30");
    }
  }
  return result;
};

// Submits a booking. This demo API always accepts the reservation.
const submitAPI = function (formData) {
  return true;
};

export { fetchAPI, submitAPI };
