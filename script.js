 // This will print the message into the console, not on the web page itself
 console.log("Day 11: JavaScript is running!"); 
 // The user's birth year should not change.
 const birthYear = 2008;
 // A score will increase as the user plays a game.
 let userScore = 0; 
// We can change its value later without re-using 'let'
 userScore = userScore + 5; // userScore is now 5
  // Define the function (the recipe)
 function greetUser() {
 console.log("Welcome back to the portfolio!");
 }
 greetUser(); // Console output: Welcome back to the portfolio!
  // Function definition accepts a parameter called 'username'
 function greetUser(username) {
 console.log("Hello, " + username + "! Your portfolio is amazing.");
 }
 // Call the function, passing "Jane" as the argument
 greetUser("Jane"); // Console output: Hello, Jane! Your portfolio is amazing
 let age = 16;
 // The condition inside the parenthesis is checked
 if (age > 15) {
 console.log("You are old enough to view all content.");
 }
 const titleElement=document.getElementById("main-title");
 console.log(titleElement);
 let bioTitle = document.querySelector(".red")
 bioTitle.textContent= "my phone number";
 console.log(bioTitle)
  setTimeout(function(){
titleElement.textContent="welcome to my portfolio!";
}, 1000);
 const myButton = document.getElementById("welcome-btn");
 console.log(myButton);
  // Define the function (the "recipe") that tells the button what to do
 function sayWelcome() {
 console.log("Button clicked! Running welcome code...");
 // We can also make changes to the DOM here!
 // For example, change the main title text
 const mainTitle = document.getElementById("main-title");
 mainTitle.textContent = "Thank you for clicking, Welcome!"; 
}
 // Connect the button's "click" event to our function 
myButton.addEventListener("click",sayWelcome);
 function changePicture () {
 profilePic =document.getElementById("profile-pic");
 profilePic.src="MESSI.jpeg";
 }
 changePicture();
 myButton.addEventListener("click", changePicture);
  // Step 1: Select the body element and the button
 const pageBody = document.getElementById("page-body");
 const toggleButton = document.getElementById("theme-toggle-btn");
 // Step 2: Define the action function
 function toggleTheme() {
 // This is the core of the dark mode feature!
 pageBody.classList.toggle("dark-mode");
 // Bonus: Update button text based on the current mode (optional advanced logic)
 if (pageBody.classList.contains("dark-mode")) {
 toggleButton.textContent = "Switch to Light Mode";
 console.log("Dark Mode Enabled");
 } else {
 toggleButton.textContent = "Toggle Dark Mode";
 console.log("Light Mode Enabled");
 }
 }
 // Step 3: Attach the listener-
 toggleButton.addEventListener("click", toggleTheme);