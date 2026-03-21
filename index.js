

document.addEventListener("DOMContentLoaded", () => {
    const learnMoreBtn = document.getElementById("learnMoreBtn");
    const moreText = document.getElementById("moreText");

    learnMoreBtn.addEventListener("click", () => {
        if (moreText.style.display === "none") {
            moreText.style.display = "block";     
            learnMoreBtn.textContent = "SHOW LESS"; 
        } else {
            moreText.style.display = "none";       
            learnMoreBtn.textContent = "LEARN MORE"; 
        }
    });
});
const wrapper = document.querySelector(".cards-wrapper");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;
const cardWidth = 320;
const totalCards = document.querySelectorAll(".card").length;

function getVisibleCards() {
  if (window.innerWidth < 576) return 1;
  if (window.innerWidth < 992) return 2;
  return 3;
}

function updateButtons() {
  const visibleCards = getVisibleCards();

  if (index <= 0) {
    prevBtn.classList.add("disabled");
  } else {
    prevBtn.classList.remove("disabled");
  }

  if (index >= totalCards - visibleCards) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.classList.remove("disabled");
  }
}

updateButtons();

nextBtn.addEventListener("click", () => {
  const visibleCards = getVisibleCards();
  if (index < totalCards - (visibleCards+5)) {
    index++;
    wrapper.style.transform = `translateX(-${index * cardWidth}px)`;
    updateButtons();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    wrapper.style.transform = `translateX(-${index * cardWidth}px)`;
    updateButtons();
  }
});


const form =document.getElementById("contact");
form.addEventListener("submit", function(e){
  e.preventDefault();

  const name=document.getElementById("name").value;
  const email=document.getElementById("email").value;
  const message=document.getElementById("message").value;

  console.log("Form Submitted Succesfully");
  console.log("Name: ", name);
  console.log("Email: ", email);
  console.log("Message: ", message);
  alert("Thank you, your message has been submitted ");
 
});

//membership
document.addEventListener("DOMContentLoaded", () => {

  const joinmembership = document.querySelectorAll(".join-btn");

  joinmembership.forEach(btn => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-plan");
      const price = btn.getAttribute("data-price");
      alert(`Thanks for joining ${plan} plan! Price: $${price}`);
    });
  });
});