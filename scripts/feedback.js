/*
Student: Antony Jules
Date: 2026-12-01
Description: Accessible local-only feedback validation and preview; no network requests or storage.
*/
"use strict";
const form = document.querySelector("#feedback-form");
const topic = document.querySelector("#topic");
const comment = document.querySelector("#comment");
const radios = Array.from(form.querySelectorAll('input[name="rating"]'));
const result = document.querySelector("#feedback-result");
form.noValidate = true;
document.querySelector("#preview-button").disabled = false;

function setError(id, message, controls) {
  const error = document.getElementById(id);
  error.textContent = message;
  error.hidden = !message;
  controls.forEach((control) => {
    if (message) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
  });
}
function clearErrors() {
  setError("topic-error", "", [topic]);
  setError("rating-error", "", radios);
  setError("comment-error", "", [comment]);
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  result.hidden = true;
  let firstInvalid = null;
  if (!topic.value) {
    setError("topic-error", "Choose the page you want to comment on.", [topic]);
    firstInvalid = topic;
  }
  const rating = form.querySelector('input[name="rating"]:checked');
  if (!rating) {
    setError("rating-error", "Choose a usefulness rating from 1 to 5.", radios);
    firstInvalid = firstInvalid || radios[0];
  }
  const message = comment.value.trim();
  if (message.length < 10 || message.length > 1000) {
    setError(
      "comment-error",
      "Enter a comment between 10 and 1,000 characters.",
      [comment],
    );
    firstInvalid = firstInvalid || comment;
  }
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  document.querySelector("#preview-meta").textContent =
    `${topic.value} · Usefulness: ${rating.value} out of 5`;
  document.querySelector("#preview-comment").textContent = message;
  result.hidden = false;
  result.focus();
});
form.addEventListener("input", () => {
  result.hidden = true;
});
form.addEventListener("change", () => {
  result.hidden = true;
});
form.addEventListener("reset", () => {
  clearErrors();
  result.hidden = true;
  document.querySelector("#preview-meta").textContent = "";
  document.querySelector("#preview-comment").textContent = "";
});
