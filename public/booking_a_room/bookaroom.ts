interface room {
  roomName: string;
  minCapacity: number;
  maxCapacity: number;
  isBooked: boolean;
  isOverTime: boolean;
  startTime: number;
  endTime: number;
  currentTime: number;
  numberOfOccupants: number;
}
const rooms = loadRooms();
async function loadRooms(): Promise<room[]> {
  const res = await fetch("/rooms");
  const rooms = await res.json();
  return rooms;
}
loadRooms();

function bookARoom(room: room) {
  if (!room.isBooked) {
    room.isBooked = true;
  }
}
