const photoInput = document.getElementById('photoInput');
const photoPreview = document.getElementById('photoPreview');
const birthdayForm = document.getElementById('birthdayForm');

// Preview uploaded photo as circle
photoInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      photoPreview.innerHTML = `<img src="${e.target.result}" alt="Photo Preview" width="150" style="border-radius: 50%;">`;
    };
    reader.readAsDataURL(file);
  } else {
    photoPreview.innerHTML = "";
  }
});

// On submitting form: save to localStorage and redirect
birthdayForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('nameInput').value.trim();
  const file = photoInput.files[0];

  if (!file) {
    alert("Please upload a photo.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    localStorage.setItem('birthdayName', name);
    localStorage.setItem('birthdayPhoto', event.target.result);
    window.location.href = 'index.html';
  };
  reader.readAsDataURL(file);
});
