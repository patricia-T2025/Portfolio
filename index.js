const firstName = "Patricia";
const bioText = "I'm a 2nd year college student that is under the program of Computer Science at the Catanduanes State University. This is my personal website. If you have questions, kindly connect with me to learn more about my journey and experiences. ";

const bioElement = document.querySelector(".bio");
if (bioElement) {
  bioElement.textContent = bioText;
}

const nameElement = document.querySelector(".Name");
if (nameElement) {
  nameElement.innerHTML = `Hi, I'm <span class="gradient-text">${firstName}!</span>`;
}

document.querySelectorAll(".btn-nav").forEach((link) => {
  const href = link.getAttribute("href");

  if (href && href.startsWith("#")) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
});
