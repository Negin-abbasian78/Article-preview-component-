const shareBox = document.querySelector('.share-box');
const shareBtn = document.querySelector('.button-share');



shareBtn.addEventListener("click",() => {
    shareBox.classList.toggle("active");
    shareBtn.classList.toggle("acctive");
})