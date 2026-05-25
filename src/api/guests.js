const API = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2604-BRANDON/guests";

export async function getGuests() {
    const response = await fetch(API);
    const result = await response.json();
    return result.data;
}

export async function getGuest(id) {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    return result.data;
}