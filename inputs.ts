function getinfo() {
  var nameInput = document.getElementById("username") as HTMLInputElement;
  var input: string = nameInput.value;
  var emailInput = document.getElementById("email") as HTMLInputElement;
  var email: string = emailInput.value;
  var ageinput = document.getElementById("age") as HTMLInputElement;
  var age: string = ageinput.value;
  console.log(input, email, age);
}
