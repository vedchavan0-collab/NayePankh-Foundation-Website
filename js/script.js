const form = document.getElementById("volunteerForm");

if(form){
form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you for registering as a volunteer!");

form.reset();

});
}