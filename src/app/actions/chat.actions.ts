"use server";

export async function getChats() {
  return [
    {
      id: "chat_1",
      name: "React Study Group",
      type: "GROUP",
      lastMessage: "Are we meeting tonight?",
      time: "10:30 AM",
      unread: 3,
      members: ["Yogesh", "Aman", "Priya"]
    },
    {
      id: "chat_2",
      name: "Rahul Verma",
      type: "DM",
      lastMessage: "Thanks for the help with the DB schema!",
      time: "Yesterday",
      unread: 0,
      avatar: "/avatars/rahul.png"
    }
  ];
}

export async function getChatMessages(chatId: string) {
  return [
    {
      id: "msg_1",
      sender: "Aman",
      content: "Hey guys, did anyone finish the assignment?",
      time: "10:00 AM",
      isMe: false
    },
    {
      id: "msg_2",
      sender: "Yogesh",
      content: "Almost done. The last question is tricky.",
      time: "10:15 AM",
      isMe: true
    },
    {
      id: "msg_3",
      sender: "Priya",
      content: "Are we meeting tonight to discuss it?",
      time: "10:30 AM",
      isMe: false
    }
  ];
}
