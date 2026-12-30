const VERSION = "1.5"; // 公開するたびに上げる（index.html の ?v= も同じ番号にする）

let count = localStorage.getItem("workCount") || 1066;
document.getElementById("count").textContent = count;

let currentType = "";
let nightType = "";
let titleDay = ""; // 見出しの曜日部分（例：月曜日、月曜日夜勤C）

// バージョン表示（古い index.html が残っていて表示場所がなくても止まらないようにする）
let versionArea = document.getElementById("version");
if (versionArea) {
  versionArea.textContent = "バージョン " + VERSION;
}

document.getElementById("startBtn").onclick = function() {

  document.getElementById("startBtn").classList.add("hidden");

  // 画面を開いたままでも正しく判定できるよう、押した時点の値を見る
  if (localStorage.getItem("posted") === "true") {
    document.getElementById("checkArea").classList.remove("hidden");
  } else {
    document.getElementById("appArea").classList.remove("hidden");
  }

    };


// 見出しを今の日数で表示
function updateTitle() {

  document.getElementById("title").textContent =
    "出勤" + count + "日目 " + titleDay;

}


// 昼勤
function selectDay() {

  currentType = "day";
document.getElementById("nightArea").classList.add("hidden");
  document.getElementById("inputArea").classList.remove("hidden");

  document.getElementById("firstLabel").textContent = "午前";
  document.getElementById("secondLabel").textContent = "午後";

  let date = new Date();

  let week = ["日","月","火","水","木","金","土"];

  titleDay = week[date.getDay()] + "曜日";
  updateTitle();

}


// 夜勤
function selectNight() {

  document.getElementById("firstLabel").textContent = "前";
  document.getElementById("secondLabel").textContent = "後";

  document.getElementById("nightArea").classList.remove("hidden");

  // C〜Fを選ぶまで入力欄を隠す（書いた文章は残る）
  document.getElementById("inputArea").classList.add("hidden");

}


// 夜勤種類
function selectNightType(type) {

  nightType = type;
  currentType = "night";

  document.getElementById("firstLabel").textContent = "前";
  document.getElementById("secondLabel").textContent = "後";
  document.getElementById("inputArea").classList.remove("hidden");
  document.getElementById("inputArea").scrollIntoView({
  behavior: "smooth",
  block: "start"
});
  let date = new Date();

  // 午前中（0:00～11:59）なら前日に戻す
  if (date.getHours() < 12) {
    date.setDate(date.getDate() - 1);
  }

  let week = ["日","月","火","水","木","金","土"];

  titleDay = week[date.getDay()] + "曜日夜勤" + nightType;
  updateTitle();

}


// X投稿
function postX() {

  let title = document.getElementById("title").textContent;

  let firstLabel = document.getElementById("firstLabel").textContent;

  let secondLabel = document.getElementById("secondLabel").textContent;

  let first = document.getElementById("first").value;

  let second = document.getElementById("second").value;

  let overtime = document.getElementById("overtime").value;


 let text =
`${title}

${firstLabel} ${first}

${secondLabel} ${second}

残業${overtime}`;


  let url =
  "https://twitter.com/intent/tweet?text=" +
  encodeURIComponent(text);


  window.open(url, "_blank");
  localStorage.setItem("posted", "true");

  // 最初の画面に戻す（書いた文章は残る）
  document.getElementById("appArea").classList.add("hidden");
  document.getElementById("nightArea").classList.add("hidden");
  document.getElementById("inputArea").classList.add("hidden");
  document.getElementById("startBtn").classList.remove("hidden");

}

function postedYes(){

  count++;

  localStorage.setItem("workCount", count);
  localStorage.setItem("posted", "false");

  document.getElementById("count").textContent = count;

  document.getElementById("checkArea").classList.add("hidden");
  document.getElementById("appArea").classList.remove("hidden");

}


function postedNo(){

  localStorage.setItem("posted", "false");

  document.getElementById("checkArea").classList.add("hidden");
  document.getElementById("appArea").classList.remove("hidden");

}

function adjustCount(){

  document.getElementById("adjustArea").classList.remove("hidden");

  document.getElementById("countInput").value = count;

}


// 日数を変えずに閉じる
function cancelAdjust(){

  document.getElementById("adjustArea").classList.add("hidden");

}


function saveCount(){

  let newCount = Number(document.getElementById("countInput").value);

  // 空欄は0になるので、ここで一緒にはじかれる
  if (!Number.isSafeInteger(newCount) || newCount < 1) {
    alert("出勤日数は1以上の整数で入力してください");
    return;
  }

  count = newCount;

  localStorage.setItem("workCount", count);

  document.getElementById("count").textContent = count;
  updateTitle();

  document.getElementById("adjustArea").classList.add("hidden");

}
