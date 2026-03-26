"use client";

import { useState } from "react";
import { users } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendIcon } from "lucide-react";

// Mock initial conversations
const mockConversations = {
  user1: [
    { sender: "user1", text: "Hi! I saw your post. I can build the React Native app for you.", time: "10:00 AM" },
    { sender: "me", text: "Great! What is your estimated timeline and scope?", time: "10:05 AM" },
    { sender: "user1", text: "I can deliver the MVP within 4 weeks for $3,000. Is that within your budget?", time: "10:15 AM" }
  ],
  user3: [
    { sender: "user3", text: "Hello! Here are the initial wireframes for your project.", time: "Yesterday" },
    { sender: "me", text: "They look amazing. Can you make the primary color slightly darker?", time: "Yesterday" },
    { sender: "user3", text: "Absolutely, I'll send over the updated version tonight.", time: "Yesterday" }
  ],
  user5: [
    { sender: "user5", text: "Are you still looking for a Technical Writer for your API docs?", time: "Monday" }
  ]
};

const defaultUserIds = ["user1", "user3", "user5"];

export default function MessagesPage() {
  const [activeUser, setActiveUser] = useState(defaultUserIds[0]);
  const [chats, setChats] = useState(mockConversations);
  const [inputValue, setInputValue] = useState("");

  const conversationUsers = defaultUserIds.map(id => users.find(u => u.id === id)).filter(Boolean);
  const activeChatDetails = conversationUsers.find(u => u?.id === activeUser);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setChats(prev => ({
      ...prev,
      [activeUser]: [
        ...(prev[activeUser as keyof typeof prev] || []),
        { sender: "me", text: inputValue, time: "Just now" }
      ]
    }));
    setInputValue("");
  };

  return (
    <div className="container py-8 max-w-6xl mx-auto h-[calc(100vh-4rem)] flex gap-6">
      <div className="w-1/3 flex flex-col border rounded-xl overflow-hidden bg-card">
        <div className="p-4 border-b bg-muted/50">
          <h2 className="font-semibold text-lg font-headline">Inbox</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversationUsers.map(user => (
            <div 
              key={user!.id}
              onClick={() => setActiveUser(user!.id)}
              className={`p-4 border-b cursor-pointer flex items-center gap-4 transition-colors hover:bg-muted/50 ${activeUser === user!.id ? 'bg-muted/80' : ''}`}
            >
              <Avatar>
                <AvatarImage src={user!.profilePicture} />
                <AvatarFallback>{user!.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <h3 className="font-medium truncate">{user!.name}</h3>
                <p className="text-sm text-muted-foreground truncate">
                  {chats[user!.id as keyof typeof chats]?.slice(-1)[0]?.text || "No messages yet"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-2/3 border rounded-xl flex flex-col bg-card overflow-hidden">
        {activeChatDetails ? (
          <>
            <div className="p-4 border-b flex items-center gap-4 bg-muted/50">
              <Avatar>
                <AvatarImage src={activeChatDetails.profilePicture} />
                <AvatarFallback>{activeChatDetails.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold font-headline">{activeChatDetails.name}</h2>
                <p className="text-xs text-muted-foreground">{activeChatDetails.role === 'freelancer' ? 'Top Rated Freelancer' : 'Client'}</p>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {(chats[activeUser as keyof typeof chats] || []).map((msg, i) => (
                <div key={i} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-4 py-2 rounded-2xl max-w-[70%] ${msg.sender === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 mx-1">{msg.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2 bg-background">
              <Input 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message to negotiate..." 
                className="flex-1 rounded-full bg-muted/50"
              />
              <Button type="submit" size="icon" className="rounded-full shrink-0">
                <SendIcon className="w-4 h-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a conversation to start messaging
          </div>
        )}
      </div>
    </div>
  );
}
