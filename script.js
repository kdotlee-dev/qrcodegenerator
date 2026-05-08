const input = document.getElementById("input");
const button = document.getElementById("button");
const image = document.getElementById("image");
const downloadButton = document.getElementById("download-button");
let currentDataUrl = "";

button.addEventListener("click", () => {
  QRCode.toDataURL(input.value).then((dataUrl) => {
    console.log(dataUrl);
    image.src = dataUrl;
    currentDataUrl = dataUrl;
    downloadButton.style.display = "inline-block";
  });
});

downloadButton.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = currentDataUrl;
  link.download = "qrcode.png";
  link.click();
});
