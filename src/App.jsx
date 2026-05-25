import { useState } from "react";
import GuestList from "./GuestList";
import GuestDetails from "./GuestDetails";

export default function App() {
  const [selectedGuest, setSelectedGuest] = useState(null);

  if (selectedGuest) {
  return (
    <GuestDetails
      selectedGuest={selectedGuest}
      setSelectedGuest={setSelectedGuest}/>
    );
  }
  return (
  <GuestList setSelectedGuest={setSelectedGuest}/>
  );
}
