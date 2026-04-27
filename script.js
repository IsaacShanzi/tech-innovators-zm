function showMessage() {
  alert("Welcome to Tech Innovators! We are ready to build smart digital solutions for you.");
}

function sendMessage(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  let businessEmail = "isaacsha804@gmail.com";

  let subject = "New message from Tech Innovators website";

  let body =
    "Name: " + name + "%0D%0A" +
    "Email: " + email + "%0D%0A%0D%0A" +
    "Message:%0D%0A" + message;

  window.location.href =
    "mailto:" + businessEmail + "?subject=" + subject + "&body=" + body;

  alert("Your email app will open so you can send the message.");

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}

/* SCROLL ANIMATIONS */
const animatedElements = document.querySelectorAll(
  ".section-title, .about-content, .card, .project-box, .contact-box, .banner"
);

animatedElements.forEach((element) => {
  element.classList.add("fade-in");
});

function showOnScroll() {
  animatedElements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 100;

    if (elementPosition < screenPosition) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);