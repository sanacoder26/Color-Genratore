const generateBtn = document.getElementById("generate");
    const copyBtn = document.getElementById("copy");
    const colorCode = document.getElementById("colorCode");
    const modeBtn = document.getElementById("mode");

    const randomColor = () => {
      const hex = "0123456789ABCDEF";
      let color = "#";

      for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
      }
      return color;
    };

    generateBtn.addEventListener("click", () => {
      const newColor = randomColor();
      document.body.style.backgroundColor = newColor;
      colorCode.innerText = newColor;
    });

    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(colorCode.innerText);
    

 Swal.fire({
  icon: "success",
  title: "Copied!",
  text: `Color ${colorCode.innerText} copied`,
  background: "#1f1f1f",
  color: "#fff",
  showConfirmButton: false,
  timer: 1500
});
});
    modeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      if (document.body.classList.contains("dark")) {
        modeBtn.innerText = "☀️ Light Mode";
      } else {
        modeBtn.innerText = "🌙 Dark Mode";
      }
    });


    
  

// const btn = document.getElementById("btn");
// const colorCode = document.getElementById("colorCode");

// const randomColor = () => {
//   const hex = "0123456789ABCDEF";
//   let color = "#";

//   for (let i = 0; i < 6; i++) {
//     color += hex[Math.floor(Math.random() * 16)];
//   }

//   return color;
// };

// btn.addEventListener("click", () => {
//   const newColor = randomColor();
//   document.body.style.backgroundColor = newColor;
//   colorCode.innerText = `Color Code: ${newColor}`;
// });
