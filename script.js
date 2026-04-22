function changeText() {
  document.getElementById("title").innerHTML = "You cliked the button!";
}

function changeColor() {
  document.body.style.backgroundColor = "lightblue";
}

let count = 0;
function increase() {
  count++;
  document.getElementById("count").innerHTML = count;
}

function decrease() {
  count--;
  document.getElementById("count").innerHTML = count;
}
