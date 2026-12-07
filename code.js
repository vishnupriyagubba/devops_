const form = document.getElementById('registration');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
alert("name" +name+"email"+email);
});