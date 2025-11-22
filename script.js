const ORIGINAL_TEXT = "Hover over an image below to display here";
const IMAGE_DIV_ID = "image";

function upDate(previewPic) {
  console.log("upDate déclenchée");

  console.log("previewPic:", previewPic);
  console.log("previewPic.alt:", previewPic.alt);
  console.log("previewPic.src:", previewPic.src);

  const imageDiv = document.getElementById(IMAGE_DIV_ID);
  if (!imageDiv) {
    console.warn("Element #image introuvable");
    return;
  }

  imageDiv.textContent = previewPic.alt || "";

  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  console.log("unDo déclenchée");

  const imageDiv = document.getElementById(IMAGE_DIV_ID);
  if (!imageDiv) return;

  imageDiv.textContent = ORIGINAL_TEXT;

  
  imageDiv.style.backgroundImage = "url('')";
}

document.addEventListener("DOMContentLoaded", function () {
  const thumbs = document.querySelectorAll("img.preview");
  thumbs.forEach(img => {
    img.addEventListener("mouseover", function () {
      upDate(img);
    });
    img.addEventListener("mouseout", unDo);

    img.addEventListener("touchstart", function (e) {
      e.preventDefault(); 
      upDate(img);
    });
    img.addEventListener("touchend", unDo);
  });
});
