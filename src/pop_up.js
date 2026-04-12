function displayAllRoomInfo() {
  const room = document.getElementById("room1");

  room.textContent = "Hi";

  room.addEventListener("mouseout", function () {
    room.textContent = "";
  });
}
