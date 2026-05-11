let imgBox = document.getElementById("img-box");
let qrImage = document.getElementById("qr-image");
let textInput = document.getElementById("text-input");
let generateBtn = document.getElementById("generate-btn");  

function generateQRCode() {
    if (textInput.value.length > 0) {
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(textInput.value);
        imgBox.classList.add("show");
    } else {
        textInput.classList.add("error");
        setTimeout(() => {
            textInput.classList.remove("error");
        }, 1000);
        imgBox.classList.remove("show");
    }   
}
generateBtn.addEventListener("click", generateQRCode);


