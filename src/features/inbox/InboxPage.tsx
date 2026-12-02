import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronDown,
  Circle,
  Clock3,
  Headphones,
  Inbox,
  MoreHorizontal,
  Paperclip,
  Search,
  Send,
  Smile,
  UserRound,
} from "lucide-react";

type Message = {
  id: number;
  sender: "customer" | "agent";
  text: string;
  time: string;
};

type Conversation = {
  id: string;
  name: string;
  email: string;
  initials: string;
  subject: string;
  preview: string;
  time: string;
  status: "Open" | "Pending" | "Resolved";
  priority: "Urgent" | "High" | "Normal";
  channel: string;
  agent: string;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: "CNV-2048",
    name: "Olivia Parker",
    email: "olivia.parker@example.com",
    initials: "OP",
    subject: "Payment charged twice for my order",
    preview: "I can see two transactions on my account...",
    time: "10:42 AM",
    status: "Open",
    priority: "Urgent",
    channel: "Email",
    agent: "Sarah Johnson",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "Hi, I placed an order yesterday, but I can see that my card was charged twice. Can you please check this?",
        time: "10:28 AM",
      },
      {
        id: 2,
        sender: "agent",
        text: "Hi Olivia! Thanks for reaching out. I’m sorry about the duplicate charge. I’ll check the transaction details for you.",
        time: "10:34 AM",
      },
      {
        id: 3,
        sender: "customer",
        text: "Thank you. I can see two transactions on my account for the same order.",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: "CNV-2047",
    name: "James Wilson",
    email: "james.wilson@example.com",
    initials: "JW",
    subject: "Unable to update delivery address",
    preview: "The address edit option is not working...",
    time: "10:18 AM",
    status: "Open",
    priority: "High",
    channel: "Chat",
    agent: "Daniel Wilson",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "I need to change the delivery address for my recent order. The edit option is not working.",
        time: "10:05 AM",
      },
      {
        id: 2,
        sender: "agent",
        text: "I can help with that. Could you share your order number?",
        time: "10:18 AM",
      },
    ],
  },
  {
    id: "CNV-2045",
    name: "Sophia Bennett",
    email: "sophia.bennett@example.com",
    initials: "SB",
    subject: "Refund still not received",
    preview: "It has been several business days...",
    time: "9:56 AM",
    status: "Pending",
    priority: "High",
    channel: "Email",
    agent: "Sarah Johnson",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "My refund was approved several days ago, but I still haven’t received it.",
        time: "9:56 AM",
      },
    ],
  },
  {
    id: "CNV-2042",
    name: "Noah Thompson",
    email: "noah.thompson@example.com",
    initials: "NT",
    subject: "Product arrived with damaged packaging",
    preview: "The box was damaged when it arrived...",
    time: "9:21 AM",
    status: "Open",
    priority: "Normal",
    channel: "Web",
    agent: "Emily Martin",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "The box was damaged when it arrived. I wanted to report this issue.",
        time: "9:21 AM",
      },
    ],
  },
  {
    id: "CNV-2039",
    name: "Emma Collins",
    email: "emma.collins@example.com",
    initials: "EC",
    subject: "Question about return policy",
    preview: "Can I return an item after opening it?",
    time: "Yesterday",
    status: "Resolved",
    priority: "Normal",
    channel: "Chat",
    agent: "Daniel Wilson",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "Can I return an item after opening its packaging?",
        time: "Yesterday",
      },
      {
        id: 2,
        sender: "agent",
        text: "Yes, provided the product meets our return policy conditions.",
        time: "Yesterday",
      },
    ],
  },
];

const agents = ["Sarah Johnson", "Daniel Wilson", "Emily Martin", "Unassigned"];

const priorityColors: Record<string, string> = {
  Urgent: "bg-[#f9e9e7] text-[#a7463f]",
  High: "bg-[#f5efe2] text-[#96702e]",
  Normal: "bg-[#edf1e9] text-[#617653]",
};

export default function InboxPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState("CNV-2048");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [reply, setReply] = useState("");
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const query = search.toLowerCase();

      const matchesSearch =
        conversation.name.toLowerCase().includes(query) ||
        conversation.subject.toLowerCase().includes(query) ||
        conversation.id.toLowerCase().includes(query);

      const matchesFilter = filter === "All" || conversation.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [conversations, search, filter]);

  useEffect(() => {
  const selectedIsVisible = filteredConversations.some(
    (conversation) => conversation.id === selectedId,
  );

  if (!selectedIsVisible) {
    const firstConversation = filteredConversations[0];

    setSelectedId(firstConversation?.id ?? "");

    if (!firstConversation) {
      setIsMobileChatOpen(false);
    }
  }
}, [filteredConversations, selectedId]);

  const selectedConversation = filteredConversations.find(
    (conversation) => conversation.id === selectedId,
  );

  function updateConversation(id: string, updates: Partial<Conversation>) {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? { ...conversation, ...updates } : conversation,
      ),
    );
  }

  function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!reply.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "agent",
      text: reply.trim(),
      time: new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date()),
    };

    updateConversation(selectedConversation.id, {
      messages: [...selectedConversation.messages, newMessage],
      preview: reply.trim(),
      time: "Just now",
      status: "Open",
    });

    setReply("");
  }

  return (
    <div className="flex h-[calc(100dvh-110px)] min-h-[460px] flex-col overflow-hidden rounded-lg border border-[#e2e5dd] bg-white lg:flex-row">
      {/* Conversation list */}
      <aside
  className={`${
    isMobileChatOpen ? "hidden lg:flex" : "flex"
  } min-h-0 w-full flex-1 shrink-0 flex-col border-b border-[#e5e8e1] lg:w-[320px] lg:flex-none lg:border-b-0 lg:border-r`}
>
        <div className="border-b border-[#e5e8e1] p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#25352d]">
                Conversations
              </h2>
              <p className="mt-1 text-xs text-[#7b857d]">
                Manage customer conversations
              </p>
            </div>
            <button
              type="button"
              aria-label="More inbox options"
              className="rounded-md p-2 text-[#778279] hover:bg-[#f2f3ee]"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>

          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89928b]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-md border border-[#e2e5dd] bg-[#fafbf8] py-2.5 pl-9 pr-3 text-xs text-[#303b34] outline-none placeholder:text-[#a0a8a1] focus:border-[#82977f]"
            />
          </div>

          <div className="mt-3 flex gap-1 overflow-x-auto">
            {["All", "Open", "Pending", "Resolved"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setFilter(item)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-[11px] font-medium ${
                  filter === item
                    ? "bg-[#eaf0e7] text-[#355640]"
                    : "text-[#78837a] hover:bg-[#f4f5f1]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => (
            <button
              type="button"
              key={conversation.id}
              onClick={() => {
                setSelectedId(conversation.id);
                setReply("");
                setIsMobileChatOpen(true);
              }}
              className={`w-full border-b border-[#edf0ea] p-4 text-left ${
                selectedId === conversation.id
                  ? "bg-[#f2f5ef]"
                  : "hover:bg-[#fafbf8]"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9ede5] text-[11px] font-semibold text-[#526a58]">
                  {conversation.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[13px] font-semibold text-[#303b34]">
                      {conversation.name}
                    </p>
                    <span className="shrink-0 text-[10px] text-[#929b94]">
                      {conversation.time}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs font-medium text-[#56645a]">
                    {conversation.subject}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-[#89928b]">
                    {conversation.preview}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-medium ${priorityColors[conversation.priority]}`}
                    >
                      {conversation.priority}
                    </span>
                    <span className="text-[10px] text-[#89928b]">
                      {conversation.status}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}

          {filteredConversations.length === 0 && (
            <div className="px-5 py-12 text-center">
              <Inbox className="mx-auto mb-3 text-[#a0a8a1]" size={22} />
              <p className="text-sm font-medium text-[#526056]">
                No conversations found
              </p>
              <p className="mt-1 text-xs text-[#89928b]">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Conversation thread */}
    <main
  className={`${
    isMobileChatOpen ? "flex" : "hidden lg:flex"
  } min-h-0 min-w-0 flex-1 flex-col`}
>
        {selectedConversation ? (
          <>
            <button
  type="button"
  onClick={() => setIsMobileChatOpen(false)}
  aria-label="Back to conversations"
  className="shrink-0 rounded-md p-2 text-[#526056] hover:bg-[#f2f3ee] lg:hidden"
>
  <ArrowLeft size={18} />
</button>
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9ede5] text-xs font-semibold text-[#526a58]">
                  {selectedConversation.initials}
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-[#25352d]">
                    {selectedConversation.name}
                  </h2>
                  <p className="truncate text-[11px] text-[#89928b]">
                    {selectedConversation.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded bg-[#f5efe2] px-2 py-1 text-[10px] font-medium text-[#96702e] sm:inline-flex">
                  {selectedConversation.priority}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateConversation(selectedConversation.id, {
                      status:
                        selectedConversation.status === "Resolved"
                          ? "Open"
                          : "Resolved",
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#dfe4dc] px-3 py-2 text-xs font-medium text-[#526056] hover:bg-[#f4f5f1]"
                >
                  <Check size={14} />
                  {selectedConversation.status === "Resolved"
                    ? "Reopen"
                    : "Resolve"}
                </button>
              </div>
              
            
            

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#edf0ea] px-5 py-3 text-[11px] text-[#778279]">
              <span className="inline-flex items-center gap-1.5">
                <Headphones size={13} />
                {selectedConversation.channel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Circle size={11} />
                {selectedConversation.status}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 size={13} />
                {selectedConversation.id}
              </span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#fafbf8] px-5 py-6">
              <div className="mb-6 text-center">
                <span className="rounded-full border border-[#e5e8e1] bg-white px-3 py-1 text-[10px] text-[#89928b]">
                  Conversation history
                </span>
              </div>

              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`mb-5 flex flex-col ${
                    message.sender === "agent" ? "items-end" : "items-start"
                  }`}
                >
                  <p className="mb-1.5 text-[10px] font-medium text-[#89928b]">
                    {message.sender === "agent"
                      ? "You"
                      : selectedConversation.name}
                    {" · "}
                    {message.time}
                  </p>

                  <div
                    className={`max-w-[78%] rounded-xl px-4 py-3 ${
                      message.sender === "agent"
                        ? "rounded-tr-sm bg-[#eaf0e7] text-[#354b3b]"
                        : "rounded-tl-sm border border-[#e5e8e1] bg-white text-[#46534a]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-[13px] leading-6">
                      {message.text}
                    </p>
                  </div>

                  {message.sender === "agent" && (
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#89928b]">
                      <CheckCheck size={12} />
                      Sent
                    </span>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={sendReply}
              className="shrink-0 border-t border-[#e5e8e1] bg-white p-4"
            >
              <textarea
                value={reply}
                onChange={(event) => setReply(event.target.value)}
                placeholder="Write a reply..."
                rows={3}
                className="w-full resize-none border-0 bg-transparent text-[13px] leading-6 text-[#303b34] outline-none placeholder:text-[#a0a8a1]"
              />

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Attachments not implemented"
                    title="Attachments not implemented yet"
                    className="rounded-md p-2 text-[#89928b]"
                  >
                    <Paperclip size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Emoji not implemented"
                    title="Emoji picker not implemented yet"
                    className="rounded-md p-2 text-[#89928b]"
                  >
                    <Smile size={16} />
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={!reply.trim()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#243b32] px-4 py-2 text-xs font-medium text-white hover:bg-[#304c40] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Send reply
                  <Send size={13} />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-center">
            <div>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#edf1e9] text-[#607660]">
                <Inbox size={21} />
              </div>
              <h2 className="mt-3 text-sm font-semibold text-[#354238]">
                Select a conversation
              </h2>
              <p className="mt-1 text-xs text-[#89928b]">
                Choose a conversation to view its messages.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Customer details */}
      {selectedConversation && (
        <aside className="hidden w-[245px] shrink-0 flex-col border-l border-[#e5e8e1] xl:flex">
          <div className="border-b border-[#e5e8e1] px-4 py-5">
            <h3 className="text-xs font-semibold text-[#354238]">
              Customer details
            </h3>

            <div className="mt-5 flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e9ede5] text-sm font-semibold text-[#526a58]">
                {selectedConversation.initials}
              </div>
              <p className="mt-3 text-sm font-semibold text-[#303b34]">
                {selectedConversation.name}
              </p>
              <p className="mt-1 break-all text-[11px] text-[#89928b]">
                {selectedConversation.email}
              </p>
            </div>
          </div>

          <div className="space-y-5 p-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.7px] text-[#89928b]">
                Assigned to
              </p>

              <div className="relative">
                <UserRound
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                />
                <select
                  value={selectedConversation.agent}
                  onChange={(event) =>
                    updateConversation(selectedConversation.id, {
                      agent: event.target.value,
                    })
                  }
                  className="w-full appearance-none rounded-md border border-[#e2e5dd] bg-white py-2 pl-9 pr-7 text-[11px] text-[#526056] outline-none focus:border-[#82977f]"
                >
                  {agents.map((agent) => (
                    <option key={agent} value={agent}>
                      {agent}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#89928b]"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.7px] text-[#89928b]">
                Priority
              </p>
              <select
                value={selectedConversation.priority}
                onChange={(event) =>
                  updateConversation(selectedConversation.id, {
                    priority: event.target.value as Conversation["priority"],
                  })
                }
                className="w-full rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-[11px] text-[#526056] outline-none focus:border-[#82977f]"
              >
                <option>Urgent</option>
                <option>High</option>
                <option>Normal</option>
              </select>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.7px] text-[#89928b]">
                Conversation
              </p>
              <div className="space-y-3 text-[11px] text-[#69766e]">
                <div className="flex justify-between gap-2">
                  <span>Reference</span>
                  <span className="font-medium text-[#354238]">
                    {selectedConversation.id}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Channel</span>
                  <span className="font-medium text-[#354238]">
                    {selectedConversation.channel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Status</span>
                  <span className="font-medium text-[#354238]">
                    {selectedConversation.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e5e8e1] pt-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.7px] text-[#89928b]">
                Customer history
              </p>
              <p className="mt-2 text-xs text-[#69766e]">
                Customer activity and order history will appear here when
                customer data is connected.
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
