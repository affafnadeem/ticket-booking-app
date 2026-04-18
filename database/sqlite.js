
let bookings=[];
export async function saveBooking(title,seats,total){bookings.push({title,seats,total});}
export async function getBookings(){return bookings;}
