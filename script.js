let imgBox = document.getElementById("img-box");
let qrImage = document.getElementById("qr-image");
let textInput = document.getElementById("text-input");
let generateBtn = document.getElementById("generate-btn");  
function generateQRCode() {
    if (textInput.value.length > 0) {
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + textInput.value;
        imgBox.style.display = "block";
    } else {
        alert("Please enter some text to generate QR code.");
        imgBox.style.display = "none";
    }   
}
generateBtn.addEventListener("click", generateQRCode);


