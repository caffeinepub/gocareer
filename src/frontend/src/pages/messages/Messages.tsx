import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Search, Send } from "lucide-react";
import { useState } from "react";

interface MessageItem {
  id: string;
  sender: "me" | "them";
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  company: string;
  role: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: MessageItem[];
}

const INIT_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    company: "InnovateTech Solutions",
    role: "Senior Software Engineer",
    avatar: "I",
    lastMessage: "We’d love to invite you for a technical interview!",
    time: "10:42 AM",
    unread: 2,
    messages: [
      {
        id: "1",
        sender: "them",
        text: "Hi! We reviewed your application for Senior Software Engineer.",
        time: "Mon 9:00 AM",
      },
      {
        id: "2",
        sender: "them",
        text: "Your background looks very impressive. We’d love to invite you for a technical interview!",
        time: "Mon 9:02 AM",
      },
      {
        id: "3",
        sender: "me",
        text: "Thank you so much! I’m very excited about this opportunity.",
        time: "Mon 9:15 AM",
      },
      {
        id: "4",
        sender: "them",
        text: "Great! How does Thursday at 2 PM work for you?",
        time: "Mon 10:42 AM",
      },
    ],
  },
  {
    id: "conv-2",
    company: "FinEdge Africa",
    role: "Product Manager",
    avatar: "F",
    lastMessage: "Can you share your portfolio?",
    time: "Yesterday",
    unread: 1,
    messages: [
      {
        id: "1",
        sender: "them",
        text: "Hello! We saw your application for the Product Manager role.",
        time: "Yesterday 2:00 PM",
      },
      {
        id: "2",
        sender: "them",
        text: "Could you share any examples of products you’ve shipped?",
        time: "Yesterday 2:01 PM",
      },
      {
        id: "3",
        sender: "me",
        text: "Of course! I’ve led 3 major product launches. I’ll share my portfolio shortly.",
        time: "Yesterday 3:30 PM",
      },
      {
        id: "4",
        sender: "them",
        text: "Can you share your portfolio?",
        time: "Yesterday 4:00 PM",
      },
    ],
  },
  {
    id: "conv-3",
    company: "DataSphere Analytics",
    role: "Data Analyst",
    avatar: "D",
    lastMessage: "Thanks for applying. We’ll be in touch!",
    time: "Mar 18",
    unread: 0,
    messages: [
      {
        id: "1",
        sender: "them",
        text: "Hi, thank you for applying to the Data Analyst position!",
        time: "Mar 18 11:00 AM",
      },
      {
        id: "2",
        sender: "them",
        text: "We’re reviewing applications and will be in touch within 5 business days.",
        time: "Mar 18 11:01 AM",
      },
      {
        id: "3",
        sender: "me",
        text: "Thank you! Looking forward to hearing from you.",
        time: "Mar 18 11:30 AM",
      },
      {
        id: "4",
        sender: "them",
        text: "Thanks for applying. We’ll be in touch!",
        time: "Mar 18 11:35 AM",
      },
    ],
  },
  {
    id: "conv-4",
    company: "EduBridge Africa",
    role: "Frontend Engineer",
    avatar: "E",
    lastMessage: "We’re scheduling second round interviews now.",
    time: "Mar 15",
    unread: 0,
    messages: [
      {
        id: "1",
        sender: "them",
        text: "Congratulations on passing the first round!",
        time: "Mar 15 9:00 AM",
      },
      {
        id: "2",
        sender: "me",
        text: "Thank you so much! I really enjoyed the technical challenge.",
        time: "Mar 15 9:20 AM",
      },
      {
        id: "3",
        sender: "them",
        text: "We’re scheduling second round interviews now.",
        time: "Mar 15 10:00 AM",
      },
    ],
  },
];

const AVATAR_COLORS = [
  "oklch(0.65 0.12 175)",
  "oklch(0.55 0.14 240)",
  "oklch(0.58 0.22 29)",
  "oklch(0.60 0.16 320)",
];

export function Messages() {
  // profile not needed here
  const [conversations, setConversations] =
    useState<Conversation[]>(INIT_CONVERSATIONS);
  const [activeId, setActiveId] = useState<string>(INIT_CONVERSATIONS[0].id);
  const [messageText, setMessageText] = useState("");

  const activeConv =
    conversations.find((c) => c.id === activeId) || conversations[0];

  const sendMessage = () => {
    const text = messageText.trim();
    if (!text) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newMsg: MessageItem = {
      id: Date.now().toString(),
      sender: "me",
      text,
      time,
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [...c.messages, newMsg],
              lastMessage: text,
              time: "Just now",
              unread: 0,
            }
          : c,
      ),
    );
    setMessageText("");
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-foreground">
          Messages
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Stay in touch with your potential employers
        </p>
      </div>

      <div
        className="bg-card rounded-2xl shadow-card overflow-hidden"
        style={{ height: "calc(100vh - 220px)" }}
      >
        <div className="flex h-full">
          {/* Conversation list */}
          <div className="w-72 border-r border-border flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  data-ocid="messages.search_input"
                  placeholder="Search conversations…"
                  className="pl-8 h-8 text-xs"
                />
              </div>
            </div>
            <ScrollArea className="flex-1">
              {conversations.map((conv, i) => (
                <button
                  type="button"
                  key={conv.id}
                  data-ocid={`messages.conversation.item.${i + 1}`}
                  onClick={() => {
                    setActiveId(conv.id);
                    setConversations((prev) =>
                      prev.map((c) =>
                        c.id === conv.id ? { ...c, unread: 0 } : c,
                      ),
                    );
                  }}
                  className={cn(
                    "w-full flex items-start gap-3 px-4 py-3 text-left transition-colors border-b border-border/50",
                    activeId === conv.id ? "bg-accent" : "hover:bg-muted/50",
                  )}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{
                      background: AVATAR_COLORS[i % AVATAR_COLORS.length],
                    }}
                  >
                    {conv.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {conv.company}
                      </p>
                      <span className="text-xs text-muted-foreground ml-1 flex-shrink-0">
                        {conv.time}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unread > 0 && (
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                      style={{ background: "oklch(0.58 0.22 29)" }}
                    >
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </ScrollArea>
          </div>

          {/* Chat area */}
          <div className="flex-1 flex flex-col">
            {/* Chat header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{
                  background:
                    AVATAR_COLORS[
                      conversations.findIndex((c) => c.id === activeId) %
                        AVATAR_COLORS.length
                    ],
                }}
              >
                {activeConv.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {activeConv.company}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activeConv.role}
                </p>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-5">
              <div className="space-y-4">
                {activeConv.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.sender === "me" ? "justify-end" : "justify-start",
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-xs px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                        msg.sender === "me"
                          ? "rounded-br-sm text-white"
                          : "rounded-bl-sm text-foreground",
                      )}
                      style={
                        msg.sender === "me"
                          ? { background: "oklch(0.65 0.12 175)" }
                          : { background: "oklch(0.94 0.005 240)" }
                      }
                    >
                      <p>{msg.text}</p>
                      <p className="text-xs mt-1" style={{ opacity: 0.7 }}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  data-ocid="messages.message.input"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder={`Message ${activeConv.company}…`}
                  className="flex-1 h-10"
                />
                <Button
                  data-ocid="messages.send.primary_button"
                  onClick={sendMessage}
                  disabled={!messageText.trim()}
                  className="h-10 w-10 p-0 rounded-xl"
                  style={{ background: "oklch(0.65 0.12 175)" }}
                >
                  <Send size={16} className="text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
