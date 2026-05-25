import { getGuest } from "./api/guests";
import { useEffect } from "react";
import { useState } from "react";

export default function GuestDetails({ selectedGuest, setSelectedGuest }) {
    const [guest, setGuest] = useState(null);

    useEffect(() => {
        const syncGuest = async () => {
            const data = await getGuest(selectedGuest);
            setGuest(data);
        };

        syncGuest();
    }, [selectedGuest]);

    if (!guest) {
        return <p>Loading...</p>
    }

    return (
        <>
            <h1>{guest.name}</h1>
            <p>Email: {guest.email}</p>
            <p>Phone: {guest.phone}</p>
            <p>Bio: {guest.bio}</p>
            <p>Job: {guest.job}</p>

            <button onClick={() => setSelectedGuest(null)}>Back</button>        
        </>
    );
}