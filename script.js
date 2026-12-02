// data
var facility = "";
var chosenSlot = "";
var slots = [
  { time: "6:00 PM", free: true },
  { time: "7:00 PM", free: false },
  { time: "8:00 PM", free: true },
  { time: "9:00 PM", free: true },
  { time: "10:00 PM", free: false }
];

// steps for progress bar (screen number -> label)
var steps = ["Start", "Facility", "Rules", "Slot", "Details", "Summary", "Staff", "End"];
var stepOfScreen = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 3, 5: 4, 6: 5, 7: 6, 8: 7, 10: 7 };

// screen change function
function go(n) {
  var all = document.querySelectorAll(".screen");
  for (var i = 0; i < all.length; i++) {
    all[i].classList.remove("show");
  }
  document.getElementById("s" + n).classList.add("show");

  if (n === 3) showSlots();
  if (n === 5) {
    document.getElementById("selInfo").innerText = facility + " at " + chosenSlot;
  }
  updateProgress(stepOfScreen[n]);
  window.scrollTo(0, 0);
}

// progress bar
function updateProgress(current) {
  var html = "";
  for (var i = 0; i < steps.length; i++) {
    var cls = i < current ? "step done" : (i === current ? "step active" : "step");
    html += '<div class="' + cls + '">' + steps[i] + '</div>';
  }
  document.getElementById("progress").innerHTML = html;
}

// choose facility
function pickFacility(name) {
  facility = name;
  document.getElementById("facName").innerText = name;
  go(2);
}

// show slot buttons
function showSlots() {
  var box = document.getElementById("slotList");
  box.innerHTML = "";
  document.getElementById("noSlotBox").style.display = "none";

  for (var i = 0; i < slots.length; i++) {
    var b = document.createElement("button");
    b.innerText = slots[i].time;
    b.className = slots[i].free ? "slot" : "slot booked";
    b.onclick = (function (s) {
      return function () { selectSlot(s); };
    })(slots[i]);
    box.appendChild(b);
  }
}

// Slot available? Yes / No
function selectSlot(s) {
  if (s.free) {            // YES path
    chosenSlot = s.time;
    go(5);
  } else {                 // NO path
    document.getElementById("noSlotBox").style.display = "block";
  }
}

// check form details
function checkDetails() {
  var name = document.getElementById("name").value.trim();
  var reg = document.getElementById("reg").value.trim();
  var players = document.getElementById("players").value;

  if (name === "" || reg === "" || players < 1) {
    document.getElementById("err").innerText = "Please fill all details.";
    return;
  }
  document.getElementById("err").innerText = "";

  document.getElementById("summaryBox").innerHTML =
    "<b>Facility:</b> " + facility + "<br>" +
    "<b>Slot:</b> " + chosenSlot + "<br>" +
    "<b>Name:</b> " + name + "<br>" +
    "<b>Reg. No:</b> " + reg + "<br>" +
    "<b>Players:</b> " + players;
  go(6);
}

// start again
function restart() {
  facility = "";
  chosenSlot = "";
  document.getElementById("name").value = "";
  document.getElementById("reg").value = "";
  document.getElementById("players").value = 2;
  go(0);
}

// page load pe progress bar dikhao
updateProgress(0);