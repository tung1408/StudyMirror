function analyze() {
  let score = document.getElementById("score").value;
  let hours = document.getElementById("hours").value;
  let result = document.getElementById("result");

  if (score < 6 && hours > 3) {
    result.innerHTML = "Bạn học nhiều nhưng có thể sai phương pháp.";
  } else if (score < 6) {
    result.innerHTML = "Bạn nên tăng thời gian học và luyện lại dạng bài yếu.";
  } else {
    result.innerHTML = "Bạn đang đi đúng hướng.";
  }
}