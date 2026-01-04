function OpenFeatures() {
  let allelems = document.querySelectorAll(".elem");
  let fullelempage = document.querySelectorAll(".fullelem");
  let fullelempagebckbtn = document.querySelectorAll(".fullelem .back");

  allelems.forEach(function name(elem) {
    elem.addEventListener("click", function () {
      fullelempage[elem.id].style.display = "block";
    });
  });

  fullelempagebckbtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullelempage[back.id].style.display = "none";
    });
  });
}
OpenFeatures();

function todolist() {
  let form = document.querySelector(".addtask form");
  let taskinput = document.querySelector(".addtask form input");
  let taskdetails = document.querySelector(".addtask form textarea");
  let taskcheck = document.querySelector(".addtask form #check");

  let currenttask = [];

  if (localStorage.getItem("currenttask")) {
    currenttask = JSON.parse(localStorage.getItem("currenttask"));
  } else {
    console.log("empty");
  }

  function renderTask() {
    let alltask = document.querySelector(".alltask");

    let tasksum = "";

    currenttask.forEach(function (elem, idx) {
      tasksum += `<div class="task">
                    <h5>${elem.task}<span class=${elem.imp}> imp</span></h5>
                    <details>${elem.details}</details>
                    <button id=${idx}>Accomplished</button>
                </div>`;
    });
    alltask.innerHTML = tasksum;
    localStorage.setItem("currenttask", JSON.stringify(currenttask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currenttask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currenttask.push({
      task: taskinput.value,
      details: taskdetails.value,
      imp: taskcheck.checked,
    });

    renderTask();

    taskinput.value = "";
    taskdetails.value = "";
    taskcheck.checked = false;
  });
}
todolist();

function dailyplanner() {
  let dayplandata = JSON.parse(localStorage.getItem("dayplandata")) || {};

  let dayplanner = document.querySelector(".day-planner");

  let hours = Array.from(
    { length: 18 },
    (_, idx) => `${5 + idx}:00 - ${6 + idx}:00`
  );

  let daysum = "";
  hours.forEach(function (elem, idx) {
    let savedata = dayplandata[idx] || "";
    daysum =
      daysum +
      `<div class="day-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="...." value=${savedata}>
                </div>`;
  });

  dayplanner.innerHTML = daysum;

  let dayplannerinput = document.querySelectorAll(".day-planner input");

  dayplannerinput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayplandata[elem.id] = elem.value;

      localStorage.setItem("dayplandata", JSON.stringify(dayplandata));
    });
  });
}
dailyplanner();

function motivation() {
  let motivationquote = document.querySelector(".motivation-2 h1");
  let motivationauthor = document.querySelector(".motivation-3 h2");

  async function fetchquote(params) {
    let motiresponse = await fetch(
      "https://motivational-spark-api.vercel.app/api/quotes/random"
    );
    let data = await motiresponse.json();

    motivationquote.innerHTML = data.quote;
    motivationauthor.innerHTML = `- ${data.author}`;
  }

  fetchquote();
}
motivation();

function pomodorotimer() {
  let totalSeconds = 25 * 60;
  let timer = document.querySelector(".pomo-timer h1");
  let session = document.querySelector(".pomodoro-fullpage h4");
  let startbtn = document.querySelector(".pomo-timer .start-timer");
  let pausebtn = document.querySelector(".pomo-timer .pause-timer");
  let resetbtn = document.querySelector(".pomo-timer .reset-timer");
  let isworksession = true;
  function upmaindatetimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    console.log(minutes, seconds);
    timer.innerHTML = `${String(minutes).padStart("2", 0)}:${String(
      seconds
    ).padStart("2", 0)}`;
  }

  let timeerinterval = null;

  function starttimer() {
    if (isworksession) {
      timeerinterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upmaindatetimer();
        } else {
          isworksession = false;
          clearInterval(timeerinterval);
          timer.innerHTML = "05:00";
          totalSeconds = 5 * 60;
          session.innerHTML = "Break";
          session.style.backgroundColor = "rgb(23, 171, 211)";
        }
      }, 5);
    } else {
      timeerinterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          upmaindatetimer();
        } else {
          isworksession = true;
          clearInterval(timeerinterval);
          timer.innerHTML = "25:00";
          totalSeconds = 25 * 60;
          session.innerHTML = "Work Session";
          session.style.backgroundColor = "rgba(0, 115, 17, 1)";
        }
      }, 10);
    }
  }
  function pausetimer() {
    clearInterval(timeerinterval);
  }
  function resettimer() {
    clearInterval(timeerinterval);
    totalSeconds = 25 * 60;
    upmaindatetimer();
  }

  startbtn.addEventListener("click", starttimer);
  pausebtn.addEventListener("click", pausetimer);
  resetbtn.addEventListener("click", resettimer);
}
pomodorotimer();

function weathertab() {
  let apikey = "a950d8bc4499463eb2e85416260301";
  let city = "Surat";

  let header1day = document.querySelector(".header-1 h1");
  let header1maindate = document.querySelector(".header-1 h2");
  let header2temp = document.querySelector(".header-2 h2");
  let header2cond = document.querySelector(".header-2 h4");
  let header2prep = document.querySelector(".header-2 .precipitation");
  let header2hum = document.querySelector(".header-2 .humidity");
  let header2wind = document.querySelector(".header-2 .wind");

  async function weatherapicall() {
    let response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`
    );
    let wdata = await response.json();
    header2temp.innerHTML = `${wdata.current.temp_c}°C`;
    header2cond.innerHTML = `${wdata.current.condition.text}`;
    header2prep.innerHTML = `Precipitation : ${wdata.current.precip_in}`;
    header2hum.innerHTML = `Humidity : ${wdata.current.humidity}`;
    header2wind.innerHTML = `Wind : ${wdata.current.wind_kph} km/h`;
  }
  weatherapicall();

  let maindate = null;
  function timedate() {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const fullmonth = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    maindate = new Date();
    let day = daysOfWeek[maindate.getDay()];
    let hours = maindate.getHours();
    let min = maindate.getMinutes();
    let secs = maindate.getSeconds();
    let date = maindate.getDate();
    let month = fullmonth[maindate.getMonth()];
    let year = maindate.getFullYear();
    header1maindate.innerHTML = `${String(date).padStart(
      "2",
      0
    )}, ${month} ,${year}`;
    header1day.innerHTML = `${day}, ${String(hours).padStart("2", 0)}:${String(
      min
    ).padStart("2", 0)}:${String(secs).padStart("2", 0)}`;
  }
  setInterval(function () {
    timedate();
  }, 1000);
}
weathertab();

function changetheme() {
  let flag = 0;
  let theme = document.querySelector(".theme");
  let rootelement = document.documentElement;
  theme.addEventListener("click", function () {
    if (flag == 0) {
      rootelement.style.setProperty("--pri", "#0F2854");
      rootelement.style.setProperty("--sec", "#1C4D8D");
      rootelement.style.setProperty("--tri", "#4988C4");
      rootelement.style.setProperty("--tex", "#BDE8F5");
      flag = 1;
    } else if (flag == 1) {
      rootelement.style.setProperty("--pri", "#6e7d53ff");
      rootelement.style.setProperty("--sec", "#909e7aff");
      rootelement.style.setProperty("--tri", "#C5D89D");
      rootelement.style.setProperty("--tex", "#F6F0D7");
      flag = 2;
    } else if (flag == 2) {
      rootelement.style.setProperty("--pri", "#857f74ff");
      rootelement.style.setProperty("--sec", "#b3b5aaff");
      rootelement.style.setProperty("--tri", "#DEDED1");
      rootelement.style.setProperty("--tex", "#fcf1c0ff");
      flag = 3;
    } else if (flag == 3) {
      rootelement.style.setProperty("--pri", "#332103");
      rootelement.style.setProperty("--sec", "#7a4d2a");
      rootelement.style.setProperty("--tri", "#dfbfa6");
      rootelement.style.setProperty("--tex", "rgb(255, 255, 255)");
      flag = 0;
    }
  });
}
changetheme()
