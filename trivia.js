
const surpriseBtn = document.getElementById('click-btn');
const message = document.querySelector(".surprise-msg");

if (surpriseBtn && message) {
  surpriseBtn.addEventListener("click", () => {
    message.style.display = 'block';
  });
}

const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');

if (yesBtn) {
  yesBtn.addEventListener("change", () => {
    window.location.href = 'trivia.html';
  });
}

if (noBtn) {
  noBtn.addEventListener("click", () => {
    alert("Who said you could say no?");
  });
}

const popup = document.getElementById("popup");
const popup2 = document.getElementById("popup2");
const nextPage = document.body.dataset.next;

document.querySelectorAll("li").forEach(option => {
  option.addEventListener("click", () => {

    if (option.classList.contains("correct")) {

      let score = parseInt(localStorage.getItem("score")) || 0;
      score++;
      localStorage.setItem("score", score);


      if (popup2) {
        popup2.style.display = "block";
      }

      setTimeout(() => {
        if (nextPage) {
          window.location.href = nextPage;
        }
      }, 2000);

    } else {

      if (popup) {
        popup.style.display = "block";

        setTimeout(() => {
          if (nextPage) {
          window.location.href = nextPage;
        }
        }, 2000);
      }

    }

  });
});


