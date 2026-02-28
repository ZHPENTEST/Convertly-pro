const ImageModule = (() => {

  function init() {
    document.getElementById("imageInput")
      .addEventListener("change", handleImage);
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(event) {
      const img = new Image();
      img.src = event.target.result;

      img.onload = function() {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        canvas.getContext("2d").drawImage(img,0,0);

        document.getElementById("downloadImage").onclick = function() {
          const link = document.createElement("a");
          link.download = "converted.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
        };
      };
    };

    reader.readAsDataURL(file);
  }

  return { init };

})();