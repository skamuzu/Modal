const modalButton = document.querySelector(".modal-btn");
const modalOverlay = document.querySelector(".modal-overlay")
const closeButton = document.querySelector(".close-button")
console.log(modalButton, modalOverlay, closeButton)

modalButton.addEventListener("click", () => {
    modalOverlay.classList.add("open-modal");
    console.log(modalOverlay.classList)
})

closeButton.addEventListener("click", () => {
    modalOverlay.classList.remove("open-modal");
    console.log(modalOverlay.classList)
})