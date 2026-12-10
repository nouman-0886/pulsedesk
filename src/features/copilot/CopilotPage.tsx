
import { useRef, useState } from "react";
import {
  Sparkles,
  MessageSquareText,
  FileText,
  HeartPulse,
  Copy,
  RefreshCw,
  Check,
  WandSparkles,
  Send,
  ChevronDown,
  Lightbulb,
  ShieldCheck,
  Clock3,
} from "lucide-react";

type Tool = "reply" | "summary" | "sentiment";
type Tone = "Professional" | "Friendly" | "Concise";

const sampleMessage =
  "Hi, I've been trying to apply the discount code SAVE20 to my order for the last two days, but it keeps showing an error. I've already tried using a different browser and checked the terms. Can someone please help me? I don't want to miss the promotion.";

const sampleConversation = [
  {
    sender: "Customer",
    message:
      "Hi, I am having trouble applying my discount code at checkout.",
  },
  {
    sender: "Agent",
    message:
      "I'm sorry about that. Could you share the code you're trying to use?",
  },
  {
    sender: "Customer",
    message:
      "It's SAVE20. It says invalid even though the promotion is still active.",
  },
];

const tools = [
  {
    id: "reply" as Tool,
    title: "Reply assistant",
    description: "Create thoughtful customer responses",
    icon: MessageSquareText,
  },
  {
    id: "summary" as Tool,
    title: "Conversation summary",
    description: "Identify issues and next steps",
    icon: FileText,
  },
  {
    id: "sentiment" as Tool,
    title: "Sentiment analysis",
    description: "Understand customer emotions",
    icon: HeartPulse,
  },
];

const guidelines = [
  "Acknowledge the customer's concern first.",
  "Keep responses clear and easy to understand.",
  "Avoid promising actions you cannot guarantee.",
  "Always review suggestions before sending.",
];

export default function CopilotPage() {
  const [activeTool, setActiveTool] = useState<Tool>("reply");
  const [tone, setTone] = useState<Tone>("Professional");
  const [customerMessage, setCustomerMessage] = useState(sampleMessage);
  const [reply, setReply] = useState("");
  const [summary, setSummary] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const generationTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  function clearGenerationTimer() {
    if (generationTimer.current) {
      clearTimeout(generationTimer.current);
      generationTimer.current = null;
    }
  }

  function clearResults() {
    clearGenerationTimer();
    setReply("");
    setSummary("");
    setSentiment("");
    setCopied(false);
    setIsGenerating(false);
  }

  function generateReply() {
    const message = customerMessage.trim().toLowerCase();
    if (!message || isGenerating) return;

    clearGenerationTimer();
    setIsGenerating(true);
    setCopied(false);

    let generatedReply = "";

    if (message.includes("refund") || message.includes("money back")) {
      generatedReply =
        "Thank you for contacting us about your refund. I'm sorry for any inconvenience. Could you please share your order number? I'll review the refund status and help you understand the next steps.";
    } else if (
      message.includes("delivery") ||
      message.includes("shipping") ||
      message.includes("tracking")
    ) {
      generatedReply =
        "Thank you for bringing this to our attention. I understand that receiving your order on time is important. Could you please share your order number? I'll help you check the latest delivery status.";
    } else if (
      message.includes("discount") ||
      message.includes("code") ||
      message.includes("promotion")
    ) {
      generatedReply =
        "Thank you for letting us know about the discount code issue. I'm sorry it hasn't worked as expected. Could you please share your order details and the discount code? We'll review its eligibility and help you find a solution.";
    } else if (
      message.includes("cancel") ||
      message.includes("cancellation")
    ) {
      generatedReply =
        "Thank you for reaching out. I can help you with your cancellation request. Please share your order number so we can check its current status and guide you through the available options.";
    } else {
      generatedReply =
        "Thank you for contacting our support team. I'm sorry you're experiencing this issue. Could you share a few more details so I can better understand your concern and help you with the next steps?";
    }

    if (tone === "Friendly") {
      generatedReply = generatedReply
        .replace(
          "Thank you for contacting us",
          "Hi there! Thanks for reaching out",
        )
        .replace(
          "Thank you for bringing this to our attention",
          "Hi there! Thanks for letting us know",
        )
        .replace(
          "Thank you for letting us know",
          "Thanks for reaching out",
        )
        .replace(
          "Thank you for reaching out",
          "Hi there! Thanks for reaching out",
        );
    }

    if (tone === "Concise") {
      generatedReply =
        "I'm sorry for the inconvenience. Please share your order details so I can review the issue and help you with the next steps.";
    }

    generationTimer.current = setTimeout(() => {
      setReply(generatedReply);
      setIsGenerating(false);
      generationTimer.current = null;
    }, 550);
  }

  function generateSummary() {
    const message = customerMessage.trim();
    if (!message || isGenerating) return;

    clearGenerationTimer();
    setIsGenerating(true);
    setCopied(false);

    generationTimer.current = setTimeout(() => {
      const lowerMessage = message.toLowerCase();

      let issue = "The customer has contacted support with a concern.";
      let nextStep =
        "Review the customer's message and request any missing details.";

      if (
        lowerMessage.includes("discount") ||
        lowerMessage.includes("promotion") ||
        lowerMessage.includes("code")
      ) {
        issue = "The customer is experiencing a discount or promotion issue.";
        nextStep =
          "Verify the discount code, promotion validity and eligibility.";
      } else if (
        lowerMessage.includes("refund") ||
        lowerMessage.includes("money back")
      ) {
        issue = "The customer is requesting help with a refund.";
        nextStep =
          "Request the order number and review the refund status.";
      } else if (
        lowerMessage.includes("delivery") ||
        lowerMessage.includes("shipping")
      ) {
        issue = "The customer is experiencing a delivery or shipping concern.";
        nextStep =
          "Check the order tracking information and provide an update.";
      } else if (
        lowerMessage.includes("cancel") ||
        lowerMessage.includes("cancellation")
      ) {
        issue = "The customer wants assistance with an order cancellation.";
        nextStep =
          "Verify the order status and check whether cancellation is possible.";
      }

      setSummary(
        [
          `Issue identified: ${issue}`,
          `Customer message: ${message}`,
          `Recommended next step: ${nextStep}`,
        ].join("\n\n"),
      );

      setIsGenerating(false);
      generationTimer.current = null;
    }, 550);
  }

  function analyzeSentiment() {
    const message = customerMessage.trim().toLowerCase();
    if (!message || isGenerating) return;

    clearGenerationTimer();
    setIsGenerating(true);
    setCopied(false);

    generationTimer.current = setTimeout(() => {
      const negativeWords = [
        "angry",
        "frustrated",
        "problem",
        "issue",
        "error",
        "terrible",
        "disappointed",
        "refund",
        "failed",
        "unable",
        "can't",
        "cannot",
        "trouble",
        "wrong",
        "unhappy",
        "not happy",
        "poor",
        "worst",
        "late",
        "broken",
      ];

      const positiveWords = [
        "great",
        "thank",
        "excellent",
        "happy",
        "love",
        "amazing",
        "appreciate",
        "wonderful",
        "perfect",
        "helpful",
        "satisfied",
        "awesome",
      ];

      const negativeCount = negativeWords.filter((word) =>
        message.includes(word),
      ).length;

      const positiveCount = positiveWords.filter((word) =>
        message.includes(word),
      ).length;

      let result: string;

      if (negativeCount > positiveCount) {
        result =
          "Negative — The customer may be experiencing frustration or dissatisfaction. Acknowledge their concern, avoid defensive language, and provide a clear next step.";
      } else if (positiveCount > negativeCount) {
        result =
          "Positive — The customer is using appreciative or satisfied language. Maintain the helpful tone and continue providing clear support.";
      } else {
        result =
          "Neutral — The message does not contain strong positive or negative signals. Respond professionally and focus on understanding the customer's request.";
      }

      setSentiment(result);
      setIsGenerating(false);
      generationTimer.current = null;
    }, 550);
  }

  async function copyText(text: string) {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  }

  function runTool() {
    if (activeTool === "reply") generateReply();
    if (activeTool === "summary") generateSummary();
    if (activeTool === "sentiment") analyzeSentiment();
  }

  const activeTitle =
    activeTool === "reply"
      ? "Reply assistant"
      : activeTool === "summary"
        ? "Conversation summary"
        : "Sentiment analysis";

  const activeDescription =
    activeTool === "reply"
      ? "Create a thoughtful response for your customer."
      : activeTool === "summary"
        ? "Identify the main issue and recommended next steps."
        : "Understand the customer's tone and emotional context.";

  const activeResult =
    activeTool === "reply"
      ? reply
      : activeTool === "summary"
        ? summary
        : sentiment;

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-6 pb-8">
      {/* Page header */}
      <header className="pd-page-enter">
        <p className="text-xs text-[var(--text-muted)]">
          Workspace <span className="mx-1">/</span> Insights
        </p>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--brand-soft)] text-[var(--brand)]">
            <Sparkles size={20} />
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              AI Copilot
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Your assistant for faster, more thoughtful customer support.
            </p>
          </div>
        </div>
      </header>

      {/* Prototype notice */}
      <section className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
        <ShieldCheck
          size={17}
          className="mt-0.5 shrink-0 text-[var(--brand)]"
        />

        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            AI assistance workspace
          </p>
          <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
            Suggestions currently use sample keyword-based logic in this
            frontend prototype. Always review responses before sending them.
          </p>
        </div>
      </section>

      {/* Tool navigation */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const selected = activeTool === tool.id;

          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                setActiveTool(tool.id);
                clearResults();
              }}
              aria-pressed={selected}
              className={`group rounded-xl border p-4 text-left transition-all duration-200 ${
                selected
                  ? "border-[var(--brand)] bg-[var(--brand-soft)] shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  size={19}
                  className={`transition-colors ${
                    selected
                      ? "text-[var(--brand)]"
                      : "text-[var(--text-secondary)] group-hover:text-[var(--brand)]"
                  }`}
                />

                {selected && (
                  <span className="rounded-full pd-button pd-button-primary px-2 py-1 text-[12px] font-semibold tracking-wide text-[var(--text-inverse)]">
                    ACTIVE
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                {tool.title}
              </p>
              <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                {tool.description}
              </p>
            </button>
          );
        })}
      </section>

      {/* Main workspace */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        {/* Editor */}
        <section className="pd-surface min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
            <div className="min-w-0">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Copilot workspace
              </p>
              <h2 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                {activeTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {activeDescription}
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
              <WandSparkles size={18} />
            </div>
          </div>

          <div className="space-y-5 p-4 sm:p-5">
            {/* Customer message */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="customer-message"
                  className="text-sm font-semibold text-[var(--text-primary)]"
                >
                  Customer message
                </label>

                <span className="rounded-md bg-[var(--surface-muted)] px-2 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
                  INPUT
                </span>
              </div>

              <textarea
                id="customer-message"
                value={customerMessage}
                onChange={(event) => {
                  setCustomerMessage(event.target.value);
                  clearResults();
                }}
                rows={5}
                placeholder="Paste a customer message here..."
                className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-sm leading-6 text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10"
              />

              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="text-xs text-[var(--text-muted)]">
                  Conversation context
                </span>
                <span className="text-xs tabular-nums text-[var(--text-muted)]">
                  {customerMessage.length} characters
                </span>
              </div>
            </div>

            {/* Tone selection */}
            {activeTool === "reply" && (
              <div>
                <label
                  htmlFor="response-tone"
                  className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
                >
                  Response tone
                </label>

                <div className="relative">
                  <select
                    id="response-tone"
                    value={tone}
                    onChange={(event) => {
                      setTone(event.target.value as Tone);
                      setReply("");
                      setCopied(false);
                    }}
                    className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-3 pr-10 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--brand)]"
                  >
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Concise</option>
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  />
                </div>
              </div>
            )}

            {/* Generate action */}
            <button
              type="button"
              onClick={runTool}
              disabled={!customerMessage.trim() || isGenerating}
              className="flex w-full items-center justify-center gap-2 rounded-lg pd-button pd-button-primary px-4 py-3.5 text-sm font-semibold text-[var(--text-inverse)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles size={15} />
                  {activeTool === "reply"
                    ? "Generate reply"
                    : activeTool === "summary"
                      ? "Summarize conversation"
                      : "Analyze sentiment"}
                </>
              )}
            </button>

            {/* Results */}
            {activeResult && !isGenerating && (
              <div className="pd-surface pd-fade-in rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {activeTool === "reply"
                        ? "Suggested response"
                        : activeTool === "summary"
                          ? "Conversation summary"
                          : "Analysis result"}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[var(--text-muted)]">
                      Review this suggestion before using it.
                    </p>
                  </div>

                  <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-1 text-[12px] font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
                    Draft
                  </span>
                </div>

                {activeTool === "sentiment" ? (
                  <div className="mt-4 flex items-start gap-3 rounded-lg bg-[var(--surface-muted)] p-3">
                    <HeartPulse
                      size={18}
                      className="mt-0.5 shrink-0 text-[var(--brand)]"
                    />
                    <p className="text-sm leading-7 text-[var(--text-primary)]">
                      {sentiment}
                    </p>
                  </div>
                ) : (
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--text-primary)]">
                    {activeResult}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                  <button
                    type="button"
                    onClick={() => copyText(activeResult)}
                    className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </button>

                  {activeTool === "reply" && (
                    <button
                      type="button"
                      onClick={generateReply}
                      disabled={isGenerating}
                      className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-muted)] disabled:opacity-50"
                    >
                      <RefreshCw size={13} />
                      Regenerate
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Context sidebar */}
        <aside className="space-y-4">
          {/* Guidelines */}
          <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-2">
              <Lightbulb
                size={16}
                className="text-[var(--brand)]"
              />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Copilot guidelines
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              {guidelines.map((item, index) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-xs font-medium text-[var(--text-secondary)]">
                    {index + 1}
                  </span>

                  <p className="pt-0.5 text-xs leading-5 text-[var(--text-secondary)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Sample conversation */}
          <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-2">
              <Clock3
                size={16}
                className="text-[var(--brand)]"
              />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Sample conversation
              </h3>
            </div>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Example context for testing the tools.
            </p>

            <div className="mt-4 space-y-4">
              {sampleConversation.map((item, index) => (
                <div key={index}>
                  <p className="mb-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                    {item.sender}
                  </p>

                  <div
                    className={`rounded-lg border p-3 ${
                      item.sender === "Agent"
                        ? "border-[var(--brand)]/20 bg-[var(--brand-soft)]"
                        : "border-[var(--border)] bg-[var(--surface-muted)]"
                    }`}
                  >
                    <p className="text-xs leading-5 text-[var(--text-primary)]">
                      {item.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Information */}
          <section className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-2">
              <Send
                size={15}
                className="text-[var(--brand)]"
              />
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Support workspace
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">
              Draft, understand, and review customer conversations from one
              workspace.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
