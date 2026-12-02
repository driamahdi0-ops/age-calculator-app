const form = document.getElementById("age-form");
const dayinput = document.getElementById("day");
const monthinput = document.getElementById("month");
const yearinput = document.getElementById("year");

const dayerror = document.getElementById("day-error");
const montherror = document.getElementById("month-error");
const yearerror = document.getElementById("year-error");

const yearsresult = document.getElementById("years-result");
const monthsresult = document.getElementById("months-result");
const daysresult = document.getElementById("days-result");

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  input.style.borderColor = "var(--red-400)";
  input.previousElementSibling.style.color = "var(--red-400)";
}

function clearError() {
  [
    [dayinput, dayerror],
    [monthinput, montherror],
    [yearinput, yearerror],
  ].forEach(([input, errorEl]) => {
    errorEl.textContent = "";
    input.style.borderColor = "var(--grey-200)";
    input.previousElementSibling.style.color = "var(--grey-500)";
  });
}

function resetResults() {
  yearsresult.textContent = "--";
  monthsresult.textContent = "--";
  daysresult.textContent = "--";
}

function isRealCalendarDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function calculateAge(day, month, birthYear) {
  const today = new Date();
  let years = today.getFullYear() - birthYear;
  let months = today.getMonth() + 1 - month;
  let days = today.getDate() - day;

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearError();

  const dayVal = dayinput.value.trim();
  const monthVal = monthinput.value.trim();
  const yearVal = yearinput.value.trim();

  const today = new Date();
  const currentYear = today.getFullYear();

  let hasError = false;

  if (!dayVal) {
    setError(dayinput, dayerror, "This field is required");
    hasError = true;
  }
  if (!monthVal) {
    setError(monthinput, montherror, "This field is required");
    hasError = true;
  }
  if (!yearVal) {
    setError(yearinput, yearerror, "This field is required");
    hasError = true;
  }

  if (hasError) {
    resetResults();
    return;
  }

  const day = Number(dayVal);
  const month = Number(monthVal);
  const year = Number(yearVal);

  if (!Number.isInteger(day) || day < 1 || day > 31) {
    setError(dayinput, dayerror, "Must be a valid day");
    hasError = true;
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    setError(monthinput, montherror, "Must be a valid month");
    hasError = true;
  }
  if (!Number.isInteger(year) || year < 1 || year > currentYear) {
    setError(yearinput, yearerror, "Must be in the past");
    hasError = true;
  }

  if (hasError) {
    resetResults();
    return;
  }

  if (!isRealCalendarDate(day, month, year)) {
    setError(dayinput, dayerror, "Must be a valid date");
    resetResults();
    return;
  }

  const birthDate = new Date(year, month - 1, day);
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (birthDate > startOfToday) {
    setError(yearinput, yearerror, "Must be in the past");
    resetResults();
    return;
  }

  const age = calculateAge(day, month, year);
  yearsresult.textContent = age.years;
  monthsresult.textContent = age.months;
  daysresult.textContent = age.days;
});