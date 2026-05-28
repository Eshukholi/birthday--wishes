// birthday.js - Complete Button Animation & Modal Functionality
$(document).ready(function() {
    // Button click - Open Mail Modal
    let mailBox = document.querySelector('#btn__letter .mail');
    let boxmail = document.querySelector('.boxMail');
    let close = document.querySelector('.boxMail .fa-xmark');
    
    mailBox.onclick = function () {
        mailBox.classList.toggle('active');
        boxmail.classList.add('active');
    }
    
    // Close button - Hide Mail Modal
    close.addEventListener('click', function () {
        boxmail.classList.remove('active');
        mailBox.classList.remove('active');
    });
    
    // Close modal when clicking outside
    boxmail.addEventListener('click', function(e) {
        if (e.target === boxmail) {
            boxmail.classList.remove('active');
            mailBox.classList.remove('active');
        }
    });
    
    // Prevent modal content from closing when clicked
    document.querySelector('.boxMail-container').addEventListener('click', function(e) {
        e.stopPropagation();
    });
});
