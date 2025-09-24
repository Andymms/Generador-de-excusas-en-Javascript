import "bootstrap";
import "./style.css";

import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let Excuse = document.querySelector(".Excuse");
  let who = ["My sister", "My grandma", "My mom", "My friend"];
  let action = ["stole", "broke", "forgot"];
  let what = ["my book", "the keys", "the car", "my phone"];
  let when = ["before the class", "yesterday", "when I was sleeping", "last night"];

  function randomExcuse() {
    let whoIndex = Math.floor(Math.random() * 4);
    let actionIndex = Math.floor(Math.random() * 3);
    let whatIndex = Math.floor(Math.random() * 4);
    let whenIndex = Math.floor(Math.random() * 4);

    return (
      who[whoIndex] +
      " " +
      action[actionIndex] +
      " " +
      what[whatIndex] +
      " " +
      when[whenIndex]
    );
  }
  document.getElementById("Excuse").innerHTML = randomExcuse();
}
