
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronDown,
  Clock3,
  Inbox,
  Mail,
  Search,
  Send,
  UserRound,
  Headphones,
  X,
  Circle,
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

const filters = ["All", "Open", "Pending", "Resolved"] as const;

type Filter = (typeof filters)[number];

const priorityStyles: Record<Conversation["priority"], string> = {
  Urgent:
    "bg-[var(--danger-soft)] text-[var(--danger)]",
  High:
    "bg-[var(--warning-soft)] text-[var(--warning)]",
  Normal:
    "bg-[var(--success-soft)] text-[var(--success)]",
};

const statusStyles: Record<Conversation["status"], string> = {
  Open:
    "bg-[var(--success-soft)] text-[var(--success)]",
  Pending:
    "bg-[var(--warning-soft)] text-[var(--warning)]",
  Resolved:
    "bg-[var(--surface-muted)] text-[var(--text-secondary)]",
};

export default function InboxPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState("CNV-2048");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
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

  // Derive the active conversation instead of syncing state in an effect:
  // if the current selection is filtered out, fall back to the first match.
  const activeId = filteredConversations.some(
    (conversation) => conversation.id === selectedId
  )
    ? selectedId
    : filteredConversations[0]?.id ?? "";

  const isChatVisible = isMobileChatOpen && filteredConversations.length > 0;

  const selectedConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  const openCount = conversations.filter(
    (conversation) => conversation.status === "Open"
  ).length;

  const pendingCount = conversations.filter(
    (conversation) => conversation.status === "Pending"
  ).length;

  function updateConversation(
    id: string,
    updates: Partial<Conversation>
  ) {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id
          ? { ...conversation, ...updates }
          : conversation
      )
    );
  }

  function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!reply.trim() || !selectedConversation) return;

    const message: Message = {
      id: Date.now(),
      sender: "agent",
      text: reply.trim(),
      time: new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date()),
    };

    updateConversation(selectedConversation.id, {
      messages: [...selectedConversation.messages, message],
      preview: reply.trim(),
      time: "Just now",
      status: "Open",
    });

    setReply("");
  }

  return (
    <div className="pd-surface flex h-[calc(100dvh-110px)] min-h-[560px] min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)]">

      {/* CONVERSATION SIDEBAR */}
      <aside
        className={`${
          isChatVisible ? "hidden lg:flex" : "flex"
        } w-full shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] lg:w-[290px] xl:w-[320px]`}
      >
        {/* Sidebar heading */}
        <div className="px-4 pb-4 pt-5 sm:px-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
                  <Headphones size={17} />
                </div>

                <div>
                  <h2 className="text-[16px] font-semibold tracking-[-0.5px] text-[var(--text-primary)]">
                    Inbox
                  </h2>
                  <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                    Customer conversations
                  </p>
                </div>
              </div>
            </div>

            <span className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)]">
              {conversations.length} total
            </span>
          </div>

          {/* Conversation summary */}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-3">
              <div className="flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                Open
              </div>
              <p className="mt-2 text-[23px] font-semibold tracking-[-1px] text-[var(--text-primary)]">
                {openCount.toString().padStart(2, "0")}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-3">
              <div className="flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--warning)]" />
                Pending
              </div>
              <p className="mt-2 text-[23px] font-semibold tracking-[-1px] text-[var(--text-primary)]">
                {pendingCount.toString().padStart(2, "0")}
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search conversations..."
              aria-label="Search conversations"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--canvas)] py-3 pl-10 pr-9 text-[13px] text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--brand-soft)]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="mt-4 flex gap-1 rounded-xl bg-[var(--surface-muted)] p-1">
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setFilter(item)}
                className={`flex-1 rounded-lg px-1 py-2 text-[12px] font-semibold transition-all duration-200 ${
                  filter === item
                    ? "bg-[var(--surface)] text-[var(--brand)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation list header */}
        <div className="flex items-center justify-between border-y border-[var(--border)] px-4 py-3 sm:px-5">
          <p className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[var(--text-muted)]">
            Recent conversations
          </p>

          <span className="text-[12px] text-[var(--text-muted)]">
            {filteredConversations.length} results
          </span>
        </div>

        {/* Conversation list */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {filteredConversations.map((conversation) => {
            const active = activeId === conversation.id;

            return (
              <button
                type="button"
                key={conversation.id}
                onClick={() => {
                  setSelectedId(conversation.id);
                  setReply("");
                  setIsMobileChatOpen(true);
                }}
                className={`group relative w-full border-b border-[var(--border)] px-4 py-4 text-left transition-colors duration-200 sm:px-5 ${
                  active
                    ? "bg-[var(--brand-soft)]/70"
                    : "hover:bg-[var(--surface-muted)]/60"
                }`}
              >
                {active && (
                  <span className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full bg-[var(--accent)]" />
                )}

                <div className="flex items-start gap-3">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[12px] font-semibold text-[var(--text-secondary)]">
                    {conversation.initials}

                    {conversation.status === "Open" && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)] bg-[var(--success)]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12px] font-semibold text-[var(--text-primary)]">
                        {conversation.name}
                      </p>

                      <span className="shrink-0 text-[11px] text-[var(--text-muted)]">
                        {conversation.time}
                      </span>
                    </div>

                    <p className="mt-1 truncate text-[13px] font-medium text-[var(--text-secondary)]">
                      {conversation.subject}
                    </p>

                    <p className="mt-1.5 truncate text-[12px] leading-4 text-[var(--text-muted)]">
                      {conversation.preview}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold ${priorityStyles[conversation.priority]}`}
                      >
                        {conversation.priority}
                      </span>

                      <span
                        className={`rounded-md px-2 py-1 text-[11px] font-medium ${statusStyles[conversation.status]}`}
                      >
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
              <Inbox
                className="mx-auto mb-3 text-[var(--text-muted)]"
                size={26}
              />
              <p className="text-[12px] font-semibold text-[var(--text-primary)]">
                No conversations found
              </p>
              <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* CHAT WORKSPACE */}
      <main
        className={`${
          isChatVisible ? "flex" : "hidden lg:flex"
        } min-h-0 min-w-0 flex-1 flex-col bg-[var(--canvas)]`}
      >
        {selectedConversation ? (
          <>
            {/* Chat header */}
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileChatOpen(false)}
                  aria-label="Back to conversations"
                  className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] lg:hidden"
                >
                  <ArrowLeft size={18} />
                </button>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--brand-soft)] text-[13px] font-semibold text-[var(--brand)]">
                  {selectedConversation.initials}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
                      {selectedConversation.name}
                    </h2>

                    <span
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyles[selectedConversation.status]}`}
                    >
                      {selectedConversation.status}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-[12px] text-[var(--text-muted)]">
                    {selectedConversation.email}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={`hidden rounded-md px-2.5 py-1.5 text-[11px] font-semibold sm:inline-flex ${priorityStyles[selectedConversation.priority]}`}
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
                  className="inline-flex items-center gap-1.5 rounded-lg pd-button pd-button-primary px-3.5 py-2.5 text-[12px] font-semibold text-[var(--text-inverse)] transition"
                >
                  <Check size={13} />
                  <span className="hidden sm:inline">
                    {selectedConversation.status === "Resolved"
                      ? "Reopen"
                      : "Resolve"}
                  </span>
                </button>
              </div>
            </header>

            {/* Conversation metadata */}
            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-3 sm:px-7">
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <Mail size={13} />
                {selectedConversation.channel}
              </span>

              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <Circle size={9} />
                {selectedConversation.status}
              </span>

              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
                <Clock3 size={13} />
                {selectedConversation.id}
              </span>

              <span className="ml-auto hidden text-[12px] text-[var(--text-muted)] sm:inline">
                Assigned to {selectedConversation.agent}
              </span>
            </div>

            {/* Messages */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-7 sm:px-8 lg:px-10">
              <div className="mb-8 flex items-center justify-center">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--border-strong)]" />
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                    Conversation history
                  </span>
                  <span className="h-px w-8 bg-[var(--border-strong)]" />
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
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[11px] font-semibold text-[var(--brand)]">
                        {selectedConversation.initials}
                      </div>
                    )}

                    <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
                      {message.sender === "agent"
                        ? "You"
                        : selectedConversation.name}
                    </span>

                    <span className="text-[11px] text-[var(--text-muted)]">
                      {message.time}
                    </span>
                  </div>

                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3.5 shadow-[var(--shadow-sm)] sm:max-w-[76%] ${
                      message.sender === "agent"
                        ? "rounded-tr-md bg-[var(--brand)] text-[var(--text-inverse)]"
                        : "rounded-tl-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-[12px] leading-[1.85] sm:text-[13px]">
                      {message.text}
                    </p>
                  </div>

                  {message.sender === "agent" && (
                    <span className="mt-2 inline-flex items-center gap-1 px-1 text-[11px] text-[var(--text-muted)]">
                      <CheckCheck size={12} />
                      Sent
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Reply composer */}
            <form
              onSubmit={sendReply}
              className="shrink-0 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 sm:px-6 sm:py-5"
            >
              <div className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--canvas)] p-3.5 transition focus-within:border-[var(--accent)] focus-within:bg-[var(--surface)] focus-within:shadow-[0_0_0_3px_var(--brand-soft)]">
                <textarea
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  placeholder="Write a reply to the customer..."
                  rows={3}
                  aria-label="Write a reply"
                  className="w-full resize-none bg-transparent text-[12px] leading-6 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
                />

                <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-2.5">
                  <span className="min-w-0 truncate text-[11px] text-[var(--text-muted)]">
                    Replying to {selectedConversation.name}
                  </span>

                  <button
                    type="submit"
                    disabled={!reply.trim()}
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg pd-button pd-button-primary px-4 py-2.5 text-[12px] font-semibold text-[var(--text-inverse)] transition disabled:cursor-not-allowed disabled:opacity-40"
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
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand-soft)] text-[var(--brand)]">
                <Inbox size={24} />
              </div>

              <h2 className="mt-4 text-[14px] font-semibold text-[var(--text-primary)]">
                Select a conversation
              </h2>

              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                Choose a conversation to view its messages.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* CUSTOMER DETAILS */}
      {selectedConversation && (
        <aside className="hidden w-[245px] shrink-0 flex-col border-l border-[var(--border)] bg-[var(--surface)] xl:flex">
          <div className="border-b border-[var(--border)] px-5 py-5">
            <h3 className="text-[12px] font-semibold text-[var(--text-primary)]">
              Customer details
            </h3>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              Profile & conversation context
            </p>
          </div>

          {/* Customer profile */}
          <div className="border-b border-[var(--border)] px-5 py-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-[5px] border-[var(--surface-muted)] bg-[var(--brand-soft)] text-[15px] font-semibold text-[var(--brand)]">
                {selectedConversation.initials}
              </div>

              <p className="mt-3 text-[13px] font-semibold text-[var(--text-primary)]">
                {selectedConversation.name}
              </p>

              <p className="mt-1 break-all text-[12px] text-[var(--text-muted)]">
                {selectedConversation.email}
              </p>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--success-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--success)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                Customer
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto p-5">
            {/* Assignment */}
            <section>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[1.1px] text-[var(--text-muted)]">
                Assignment
              </p>

              <label className="mb-2 block text-[12px] font-medium text-[var(--text-secondary)]">
                Assigned agent
              </label>

              <div className="relative">
                <UserRound
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                />

                <select
                  value={selectedConversation.agent}
                  onChange={(event) =>
                    updateConversation(selectedConversation.id, {
                      agent: event.target.value,
                    })
                  }
                  className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-7 text-[12px] text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
                >
                  {agents.map((agent) => (
                    <option key={agent} value={agent}>
                      {agent}
                    </option>
                  ))}
                </select>

                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                />
              </div>
            </section>

            {/* Priority */}
            <section>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[1.1px] text-[var(--text-muted)]">
                Priority
              </p>

              <select
                value={selectedConversation.priority}
                onChange={(event) =>
                  updateConversation(selectedConversation.id, {
                    priority: event.target.value as Conversation["priority"],
                  })
                }
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[12px] text-[var(--text-primary)] outline-none transition focus:border-[var(--accent)]"
              >
                <option>Urgent</option>
                <option>High</option>
                <option>Normal</option>
              </select>
            </section>

            {/* Conversation information */}
            <section>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[1.1px] text-[var(--text-muted)]">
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
                    className="flex items-start justify-between gap-2 text-[12px]"
                  >
                    <span className="text-[var(--text-muted)]">
                      {label}
                    </span>
                    <span className="text-right font-medium text-[var(--text-primary)]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Customer history */}
            <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-3.5">
              <div className="flex items-center gap-2">
                <Clock3
                  size={13}
                  className="text-[var(--text-secondary)]"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[var(--text-secondary)]">
                  Customer history
                </p>
              </div>

              <p className="mt-2 text-[12px] leading-5 text-[var(--text-muted)]">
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
