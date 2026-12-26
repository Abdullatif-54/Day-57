let boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
    let randomColor = Math.floor(Math.random()*16777215).toString(16);
    box.style.backgroundColor = "#" + randomColor;

});
