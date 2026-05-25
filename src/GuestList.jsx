import { getGuests } from "./api/guests";
import { useEffect } from "react";
import { useState } from "react";

export default function GuestList({ setSelectedGuest }) {
    const [guests, setGuests] = useState([]);

    useEffect(() => {
      const syncGuests = async () => {
        const data = await getGuests();
        setGuests(data);
      };  
      syncGuests();
    }, []);

    return (
        <>
            <h1>Guest List</h1>
            <ul>
                <li>
                    <h3>Name</h3>
                    <h3>Email</h3>
                    <h3>Phone</h3>
                </li>
                {guests.map((guest) => {
                    return (
                        <li key={guest.id} onClick={() => setSelectedGuest(guest.id)}>
                            <h3>{guest.name}</h3>
                            <p>{guest.email}</p>
                        </li>
                    );
                })}
            </ul>
        </>
    );  
}