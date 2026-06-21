"use server";

export async function getEvents() {
  return [
    {
      id: "evt_1",
      title: "Google Cloud Next Extended",
      type: "CONFERENCE",
      date: "Oct 12, 2026",
      time: "10:00 AM - 5:00 PM",
      location: "Main Auditorium",
      attendees: 120,
      isRegistered: true,
      coverUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop"
    },
    {
      id: "evt_2",
      title: "Web3 Developer Workshop",
      type: "WORKSHOP",
      date: "Nov 5, 2026",
      time: "2:00 PM - 4:00 PM",
      location: "Lab 3, CS Block",
      attendees: 45,
      isRegistered: false,
      coverUrl: "https://images.unsplash.com/photo-1639762681485-074b7f4fc082?w=800&auto=format&fit=crop"
    }
  ];
}

export async function registerForEvent(eventId: string) {
  return { success: true };
}
