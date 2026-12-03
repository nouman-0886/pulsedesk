
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronDown,
  Circle,
  Clock3,
  Inbox,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  Search,
  Send,
  Smile,
  UserRound,
  Headphones,
  X,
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

const agents = [
  "Sarah Johnson",
  "Daniel Wilson",
  "Emily Martin",
  "Unassigned",
];

const priorityStyles: Record<string, string> = {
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
    const query = search.toLowerCase().trim();

    return conversations.filter((conversation) => {
      const matchesSearch =
        conversation.name.toLowerCase().includes(query) ||
        conversation.subject.toLowerCase().includes(query) ||
        conversation.id.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || conversation.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [conversations, search, filter]);

  useEffect(() => {
    const selectedIsVisible = filteredConversations.some(
      (conversation) => conversation.id === selectedId,
    );

    if (!selectedIsVisible) {
      setSelectedId(filteredConversations[0]?.id ?? "");
      if (!filteredConversations.length) setIsMobileChatOpen(false);
    }
  }, [filteredConversations, selectedId]);

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === selectedId,
  );

  function updateConversation(
    id: string,
    updates: Partial<Conversation>,
  ) {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id
          ? { ...conversation, ...updates }
          : conversation,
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

  const openCount = conversations.filter(
    (conversation) => conversation.status === "Open",
  ).length;

  return (
    <div className="flex h-[calc(100dvh-110px)] min-h-[560px] overflow-hidden rounded-2xl border border-[#e3e7df] bg-white shadow-[0_8px_35px_rgba(36,59,50,0.055)]">

      {/* CONVERSATION LIST */}
      <aside
        className={`${
          isMobileChatOpen ? "hidden lg:flex" : "flex"
        } w-full shrink-0 flex-col border-r border-[#e9ece6] bg-white lg:w-[310px] xl:w-[325px]`}
      >
        <div className="px-5 pb-4 pt-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf2eb] text-[#405e48]">
                  <Headphones size={16} />
                </div>
                <h2 className="text-[17px] font-semibold tracking-[-0.5px] text-[#26372e]">
                  Inbox
                </h2>
              </div>
              <p className="mt-2 text-[11px] text-[#8b958d]">
                Manage your customer conversations
              </p>
            </div>

            <button
              type="button"
              aria-label="More inbox options"
              className="rounded-lg p-2 text-[#879188] transition hover:bg-[#f3f5f0] hover:text-[#344b3b]"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f5f7f3] px-3.5 py-3">
            <div>
              <p className="text-[10px] font-medium text-[#879188]">
                Open conversations
              </p>
              <p className="mt-0.5 text-[20px] font-semibold tracking-[-0.8px] text-[#26372e]">
                {openCount.toString().padStart(2, "0")}
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#526e56] shadow-sm">
              <MessageCircle size={16} />
            </div>
          </div>

          <div className="relative mt-4">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa39b]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-xl border border-[#e7ebe4] bg-white py-3 pl-10 pr-9 text-[11px] text-[#354238] outline-none transition placeholder:text-[#a2aaa3] focus:border-[#8da18a] focus:ring-2 focus:ring-[#edf2eb]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#89928b] hover:text-[#344b3b]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="mt-4 flex gap-1 rounded-xl bg-[#f5f7f3] p-1">
            {["All", "Open", "Pending", "Resolved"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setFilter(item)}
                className={`flex-1 rounded-lg px-1 py-2 text-[10px] font-semibold transition ${
                  filter === item
                    ? "bg-white text-[#304b39] shadow-[0_1px_4px_rgba(36,59,50,0.08)]"
                    : "text-[#89948b] hover:text-[#405b47]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#edf0eb] px-5 py-3">
          <p className="text-[9px] font-semibold uppercase tracking-[1.1px] text-[#9aa39b]">
            Recent conversations
          </p>
          <span className="text-[10px] font-medium text-[#89948b]">
            {filteredConversations.length} total
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => {
            const active = selectedId === conversation.id;

            return (
              <button
                type="button"
                key={conversation.id}
                onClick={() => {
                  setSelectedId(conversation.id);
                  setReply("");
                  setIsMobileChatOpen(true);
                }}
                className={`relative w-full border-b border-[#f0f2ee] px-5 py-4 text-left transition ${
                  active
                    ? "bg-[#f4f7f1]"
                    : "bg-white hover:bg-[#fafbf9]"
                }`}
              >
                {active && (
                  <span className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-[#527457]" />
                )}

                <div className="flex items-start gap-3">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9eee6] text-[11px] font-semibold text-[#526a58]">
                    {conversation.initials}
                    {conversation.status === "Open" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#6d9a70]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12px] font-semibold text-[#303b34]">
                        {conversation.name}
                      </p>
                      <span className="shrink-0 text-[9px] text-[#9aa39b]">
                        {conversation.time}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-[11px] font-semibold text-[#4b594f]">
                      {conversation.subject}
                    </p>

                    <p className="mt-1.5 truncate text-[10px] leading-4 text-[#929c94]">
                      {conversation.preview}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-1 text-[9px] font-semibold ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>
                      <span className="text-[9px] font-medium text-[#8e9990]">
                        {conversation.status}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}

          {filteredConversations.length === 0 && (
            <div className="px-5 py-14 text-center">
              <Inbox className="mx-auto mb-3 text-[#a0a8a1]" size={25} />
              <p className="text-[12px] font-semibold text-[#526056]">
                No conversations found
              </p>
              <p className="mt-1 text-[10px] text-[#89928b]">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* CHAT WORKSPACE */}
      <main
        className={`${
          isMobileChatOpen ? "flex" : "hidden lg:flex"
        } min-h-0 min-w-0 flex-1 flex-col bg-[#fafbf9]`}
      >
        {selectedConversation ? (
          <>
            {/* CHAT TOPBAR */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#e9ece6] bg-white px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileChatOpen(false)}
                  aria-label="Back to conversations"
                  className="rounded-lg p-2 text-[#68736c] hover:bg-[#f0f1eb] lg:hidden"
                >
                  <ArrowLeft size={18} />
                </button>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8eee5] text-[11px] font-semibold text-[#526a58]">
                  {selectedConversation.initials}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-[13px] font-semibold text-[#26372e]">
                      {selectedConversation.name}
                    </h2>
                    <span className="rounded-full bg-[#edf3eb] px-2 py-0.5 text-[9px] font-semibold text-[#55765b]">
                      {selectedConversation.status}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[10px] text-[#929c94]">
                    {selectedConversation.email}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`hidden rounded-md px-2.5 py-1.5 text-[9px] font-semibold sm:inline-flex ${priorityStyles[selectedConversation.priority]}`}
                >
                  {selectedConversation.priority} priority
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
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#263f32] px-3.5 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#365443]"
                >
                  <Check size={13} />
                  <span className="hidden sm:inline">
                    {selectedConversation.status === "Resolved"
                      ? "Reopen"
                      : "Resolve"}
                  </span>
                </button>

                <button
                  type="button"
                  aria-label="More conversation options"
                  className="rounded-lg border border-[#e7ebe4] p-2.5 text-[#7f8b81] transition hover:bg-[#f5f7f3]"
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </header>

            {/* CONVERSATION META */}
            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#e9ece6] bg-white px-5 py-3 sm:px-7">
              <span className="inline-flex items-center gap-1.5 text-[10px] text-[#7e8a80]">
                <Mail size={13} />
                {selectedConversation.channel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] text-[#7e8a80]">
                <Circle size={9} />
                {selectedConversation.status}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] text-[#7e8a80]">
                <Clock3 size={13} />
                {selectedConversation.id}
              </span>
              <span className="ml-auto hidden text-[10px] text-[#9aa39b] sm:inline">
                Assigned to {selectedConversation.agent}
              </span>
            </div>

            {/* MESSAGES */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-7 sm:px-8 lg:px-10">
              <div className="mb-8 flex items-center justify-center">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#e3e8e0]" />
                  <span className="rounded-full border border-[#e7ebe4] bg-white px-4 py-1.5 text-[9px] font-medium text-[#909b92]">
                    Conversation history
                  </span>
                  <span className="h-px w-8 bg-[#e3e8e0]" />
                </div>
              </div>

              {selectedConversation.messages.map((message) => (
                <div
                  key={message.id}
                  className={`mb-7 flex flex-col ${
                    message.sender === "agent"
                      ? "items-end"
                      : "items-start"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2 px-1">
                    {message.sender === "customer" && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e9eee6] text-[8px] font-semibold text-[#526a58]">
                        {selectedConversation.initials}
                      </div>
                    )}
                    <span className="text-[10px] font-semibold text-[#5f6d62]">
                      {message.sender === "agent"
                        ? "You"
                        : selectedConversation.name}
                    </span>
                    <span className="text-[9px] text-[#a0a8a1]">
                      {message.time}
                    </span>
                  </div>

                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3.5 shadow-[0_2px_8px_rgba(35,53,45,0.035)] sm:max-w-[76%] ${
                      message.sender === "agent"
                        ? "rounded-tr-md bg-[#263f32] text-white"
                        : "rounded-tl-md border border-[#e6eae3] bg-white text-[#46534a]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-[12px] leading-[1.85] sm:text-[13px]">
                      {message.text}
                    </p>
                  </div>

                  {message.sender === "agent" && (
                    <span className="mt-2 inline-flex items-center gap-1 px-1 text-[9px] text-[#8d9a8e]">
                      <CheckCheck size={12} />
                      Sent
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* REPLY COMPOSER */}
            <form
              onSubmit={sendReply}
              className="shrink-0 border-t border-[#e9ece6] bg-white px-4 py-4 sm:px-6 sm:py-5"
            >
              <div className="rounded-xl border border-[#e1e7de] bg-[#fafbf9] p-3.5 transition focus-within:border-[#8da18a] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(141,161,138,0.12)]">
                <textarea
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder="Write a reply to the customer..."
                  rows={3}
                  className="w-full resize-none bg-transparent text-[12px] leading-6 text-[#303b34] outline-none placeholder:text-[#a0a8a1]"
                />

                <div className="flex items-center justify-between border-t border-[#e9ece6] pt-2.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Attachments not implemented yet"
                      aria-label="Attachments not implemented"
                      className="rounded-lg p-2 text-[#89928b] transition hover:bg-[#f0f1eb]"
                    >
                      <Paperclip size={16} />
                    </button>
                    <button
                      type="button"
                      title="Emoji picker not implemented yet"
                      aria-label="Emoji not implemented"
                      className="rounded-lg p-2 text-[#89928b] transition hover:bg-[#f0f1eb]"
                    >
                      <Smile size={16} />
                    </button>
                    <span className="ml-2 hidden text-[9px] text-[#a0a8a1] sm:inline">
                      Replying to {selectedConversation.name}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!reply.trim()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#263f32] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#365443] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Send reply
                    <Send size={13} />
                  </button>
                </div>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center px-5 text-center">
            <div>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf2eb] text-[#607660]">
                <Inbox size={24} />
              </div>
              <h2 className="mt-4 text-[14px] font-semibold text-[#354238]">
                Select a conversation
              </h2>
              <p className="mt-1 text-[11px] text-[#89928b]">
                Choose a conversation to view its messages.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* CUSTOMER PROFILE */}
      {selectedConversation && (
        <aside className="hidden w-[250px] shrink-0 flex-col border-l border-[#e9ece6] bg-white xl:flex">
          <div className="flex items-center justify-between border-b border-[#edf0eb] px-5 py-5">
            <div>
              <h3 className="text-[12px] font-semibold text-[#354238]">
                Customer details
              </h3>
              <p className="mt-1 text-[9px] text-[#9aa39b]">
                Profile & conversation context
              </p>
            </div>
            <button
              type="button"
              aria-label="More customer options"
              className="rounded-md p-1.5 text-[#89928b] hover:bg-[#f0f1eb]"
            >
              <MoreHorizontal size={16} />
            </button>
          </div>

          <div className="border-b border-[#edf0eb] px-5 py-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-[5px] border-[#f1f4ee] bg-[#e6ede3] text-[15px] font-semibold text-[#526a58]">
                {selectedConversation.initials}
              </div>

              <p className="mt-3 text-[13px] font-semibold text-[#303b34]">
                {selectedConversation.name}
              </p>
              <p className="mt-1 break-all text-[10px] text-[#89928b]">
                {selectedConversation.email}
              </p>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#edf3eb] px-3 py-1.5 text-[9px] font-semibold text-[#527357]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6d9a70]" />
                Customer
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto p-5">
            <section>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[1.1px] text-[#9aa39b]">
                Assignment
              </p>

              <label className="mb-2 block text-[10px] font-medium text-[#69766c]">
                Assigned agent
              </label>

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
                  className="w-full appearance-none rounded-lg border border-[#e4e9e1] bg-white py-2.5 pl-9 pr-7 text-[10px] text-[#526056] outline-none transition focus:border-[#82977f]"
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
            </section>

            <section>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[1.1px] text-[#9aa39b]">
                Priority
              </p>
              <select
                value={selectedConversation.priority}
                onChange={(event) =>
                  updateConversation(selectedConversation.id, {
                    priority: event.target.value as Conversation["priority"],
                  })
                }
                className="w-full rounded-lg border border-[#e4e9e1] bg-white px-3 py-2.5 text-[10px] text-[#526056] outline-none transition focus:border-[#82977f]"
              >
                <option>Urgent</option>
                <option>High</option>
                <option>Normal</option>
              </select>
            </section>

            <section>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[1.1px] text-[#9aa39b]">
                Conversation info
              </p>
              <div className="space-y-3">
                {[
                  ["Reference", selectedConversation.id],
                  ["Channel", selectedConversation.channel],
                  ["Status", selectedConversation.status],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-start justify-between gap-2 text-[10px]"
                  >
                    <span className="text-[#929c94]">{label}</span>
                    <span className="text-right font-medium text-[#354238]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#edf0eb] bg-[#f8faf6] p-3.5">
              <div className="flex items-center gap-2">
                <Clock3 size={13} className="text-[#6f856f]" />
                <p className="text-[9px] font-semibold uppercase tracking-[0.8px] text-[#69766c]">
                  Customer history
                </p>
              </div>
              <p className="mt-2 text-[10px] leading-5 text-[#879188]">
                Customer activity and order history will appear here when
                customer data is connected.
              </p>
            </section>
          </div>
        </aside>
      )}
    </div>
  );
}
