import { useState } from "react";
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
    message: "Hi, I am having trouble applying my discount code at checkout.",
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

export default function CopilotPage() {
  const [activeTool, setActiveTool] = useState<Tool>("reply");
  const [tone, setTone] = useState<Tone>("Professional");
  const [customerMessage, setCustomerMessage] = useState(sampleMessage);
  const [reply, setReply] = useState("");
  const [summary, setSummary] = useState("");
  const [sentiment, setSentiment] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  function generateReply() {
    if (!customerMessage.trim()) return;

    setIsGenerating(true);
    setCopied(false);

    const message = customerMessage.toLowerCase();

    let generatedReply = "";

    if (message.includes("refund") || message.includes("money back")) {
      generatedReply =
        "Thank you for reaching out. I understand your concern regarding the refund. I'd be happy to look into this for you. Please share your order number so I can check the refund status and guide you through the next steps.";
    } else if (
      message.includes("delivery") ||
      message.includes("shipping") ||
      message.includes("order")
    ) {
      generatedReply =
        "Thank you for bringing this to our attention. I understand how important it is to receive your order on time. Please share your order number so I can review the latest delivery details and help resolve this for you.";
    } else if (
      message.includes("discount") ||
      message.includes("code") ||
      message.includes("promotion")
    ) {
      generatedReply =
        "Thank you for letting us know about the issue with your discount code. I'm sorry for the inconvenience. I'd be happy to investigate this for you. Please share your order details so we can verify the promotion and help you apply the discount.";
    } else {
      generatedReply =
        "Thank you for contacting our support team. I understand your concern and I'm sorry for the inconvenience. We appreciate you bringing this to our attention. Could you share a few more details so I can investigate and help you find the right solution?";
    }

    if (tone === "Friendly") {
      generatedReply =
        "Hi there! Thanks for reaching out. " +
        generatedReply.replace(
          "Thank you for contacting our support team. ",
          "",
        );
    }

    if (tone === "Concise") {
      generatedReply =
        "Sorry for the inconvenience. Please share your order details so I can look into this and help resolve the issue.";
    }

    setTimeout(() => {
      setReply(generatedReply);
      setIsGenerating(false);
    }, 600);
  }

  function generateSummary() {
    setIsGenerating(true);

    setTimeout(() => {
      setSummary(
        "The customer is experiencing an issue applying the SAVE20 discount code during checkout. They have already tried a different browser and checked the promotion terms, but the error persists.\n\nThe customer needs assistance verifying the promotion and resolving the checkout issue.\n\nRecommended next step: Request the order details and verify the discount code eligibility.",
      );
      setIsGenerating(false);
    }, 600);
  }

  function analyzeSentiment() {
    setIsGenerating(true);

    setTimeout(() => {
      const message = customerMessage.toLowerCase();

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
      ];

      const negativeCount = negativeWords.filter((word) =>
        message.includes(word),
      ).length;

      const positiveCount = positiveWords.filter((word) =>
        message.includes(word),
      ).length;

      if (negativeCount > positiveCount) {
        setSentiment(
          "Negative — The customer appears frustrated because the discount code is not working despite trying multiple solutions. Acknowledge the inconvenience and offer a clear next step.",
        );
      } else if (positiveCount > negativeCount) {
        setSentiment(
          "Positive — The customer uses appreciative or positive language. Maintain the helpful tone and continue providing support.",
        );
      } else {
        setSentiment(
          "Neutral — The customer communicates their request without strong positive or negative language. Respond clearly and professionally.",
        );
      }

      setIsGenerating(false);
    }, 600);
  }

  function copyReply() {
    if (!reply) return;

    void navigator.clipboard.writeText(reply);
    setCopied(true);
  }

  function runTool() {
    if (activeTool === "reply") generateReply();
    if (activeTool === "summary") generateSummary();
    if (activeTool === "sentiment") analyzeSentiment();
  }

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div>
        <p className="text-xs text-[#8b948c]">Acme Workspace / Insights</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e9eee7] text-[#526c55]">
            <Sparkles size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#25352d]">
              AI Copilot
            </h1>
            <p className="mt-1 text-sm text-[#78837a]">
              Your assistant for faster, more thoughtful customer support.
            </p>
          </div>
        </div>
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 rounded-lg border border-[#e5e8e1] bg-[#fafbf8] p-4">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#82917f]" />
        <div>
          <p className="text-xs font-medium text-[#526057]">
            AI assistance workspace
          </p>
          <p className="mt-1 text-xs leading-5 text-[#89928b]">
            Suggestions are generated from sample logic in this frontend
            prototype. Always review responses before sending them to customers.
          </p>
        </div>
      </div>

      {/* Tool navigation */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            id: "reply" as Tool,
            title: "Reply assistant",
            description: "Create customer responses",
            icon: MessageSquareText,
          },
          {
            id: "summary" as Tool,
            title: "Conversation summary",
            description: "Understand conversations faster",
            icon: FileText,
          },
          {
            id: "sentiment" as Tool,
            title: "Sentiment analysis",
            description: "Understand customer emotions",
            icon: HeartPulse,
          },
        ].map((tool) => {
          const Icon = tool.icon;
          const selected = activeTool === tool.id;

          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                setActiveTool(tool.id);
                setIsGenerating(false);
              }}
              className={`rounded-lg border p-4 text-left transition ${
                selected
                  ? "border-[#82977f] bg-[#f2f5ef]"
                  : "border-[#e5e8e1] bg-white hover:bg-[#fafbf8]"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  size={18}
                  className={selected ? "text-[#526c55]" : "text-[#89928b]"}
                />
                {selected && (
                  <span className="h-2 w-2 rounded-full bg-[#82977f]" />
                )}
              </div>
              <p className="mt-4 text-sm font-semibold text-[#354238]">
                {tool.title}
              </p>
              <p className="mt-1 text-xs text-[#89928b]">{tool.description}</p>
            </button>
          );
        })}
      </div>

      {/* Workspace */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_340px]">
        <section className="min-w-0 overflow-hidden rounded-lg border border-[#e5e8e1] bg-white">
          <div className="flex items-center justify-between border-b border-[#edf0ea] p-5">
            <div>
              <h2 className="text-sm font-semibold text-[#354238]">
                {activeTool === "reply"
                  ? "Reply assistant"
                  : activeTool === "summary"
                    ? "Conversation summary"
                    : "Sentiment analysis"}
              </h2>
              <p className="mt-1 text-xs text-[#89928b]">
                Work with customer conversation context.
              </p>
            </div>
            <WandSparkles size={18} className="text-[#82917f]" />
          </div>

          <div className="space-y-5 p-5">
            <div>
              <label className="mb-2 block text-xs font-medium text-[#526057]">
                Customer message
              </label>
              <textarea
                value={customerMessage}
                onChange={(event) => setCustomerMessage(event.target.value)}
                rows={5}
                placeholder="Paste a customer message here..."
                className="w-full resize-y rounded-md border border-[#e2e5dd] bg-[#fafbf8] p-3 text-sm leading-6 text-[#526057] outline-none focus:border-[#82977f]"
              />
              <div className="mt-2 flex justify-between">
                <span className="text-[10px] text-[#a0aaa1]">
                  Input context
                </span>
                <span className="text-[10px] tabular-nums text-[#a0aaa1]">
                  {customerMessage.length} characters
                </span>
              </div>
            </div>

            {activeTool === "reply" && (
              <div>
                <label className="mb-2 block text-xs font-medium text-[#526057]">
                  Response tone
                </label>
                <div className="relative">
                  <select
                    value={tone}
                    onChange={(event) => setTone(event.target.value as Tone)}
                    className="w-full appearance-none rounded-md border border-[#e2e5dd] bg-white px-3 py-3 pr-9 text-xs text-[#526057] outline-none focus:border-[#82977f]"
                  >
                    <option>Professional</option>
                    <option>Friendly</option>
                    <option>Concise</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#89928b]"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={runTool}
              disabled={!customerMessage.trim() || isGenerating}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#243b32] py-3 text-xs font-medium text-white transition hover:bg-[#355345] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  {activeTool === "reply"
                    ? "Generate reply"
                    : activeTool === "summary"
                      ? "Summarize conversation"
                      : "Analyze sentiment"}
                </>
              )}
            </button>

            {/* Reply output */}
            {activeTool === "reply" && reply && (
              <div className="rounded-lg border border-[#dfe7dc] bg-[#fafcf9] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-[#354238]">
                    Suggested response
                  </p>
                  <span className="text-[10px] text-[#82917f]">Draft</span>
                </div>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#526057]">
                  {reply}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#e7ece4] pt-4">
                  <button
                    type="button"
                    onClick={copyReply}
                    className="flex items-center gap-2 rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-xs font-medium text-[#526057] hover:bg-[#f2f5ef]"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy response"}
                  </button>
                  <button
                    type="button"
                    onClick={generateReply}
                    className="flex items-center gap-2 rounded-md border border-[#e2e5dd] bg-white px-3 py-2 text-xs font-medium text-[#526057] hover:bg-[#f2f5ef]"
                  >
                    <RefreshCw size={13} />
                    Regenerate
                  </button>
                </div>
              </div>
            )}

            {/* Summary output */}
            {activeTool === "summary" && summary && (
              <div className="rounded-lg border border-[#dfe7dc] bg-[#fafcf9] p-4">
                <p className="text-xs font-semibold text-[#354238]">
                  Conversation summary
                </p>
                <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[#526057]">
                  {summary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(summary);
                  }}
                  className="mt-4 flex items-center gap-2 border-t border-[#e7ece4] pt-4 text-xs font-medium text-[#526057] hover:text-[#243b32]"
                >
                  <Copy size={14} />
                  Copy summary
                </button>
              </div>
            )}

            {/* Sentiment output */}
            {activeTool === "sentiment" && sentiment && (
              <div className="rounded-lg border border-[#dfe7dc] bg-[#fafcf9] p-4">
                <p className="text-xs font-semibold text-[#354238]">
                  Analysis result
                </p>
                <p className="mt-4 text-sm leading-7 text-[#526057]">
                  {sentiment}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Context panel */}
        <aside className="space-y-4">
          <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
            <div className="flex items-center gap-2">
              <Lightbulb size={16} className="text-[#82917f]" />
              <h3 className="text-xs font-semibold text-[#354238]">
                Copilot guidelines
              </h3>
            </div>
            <div className="mt-4 space-y-4">
              {[
                "Acknowledge the customer's concern first.",
                "Keep responses clear and easy to understand.",
                "Avoid promising actions you cannot guarantee.",
                "Always review AI suggestions before sending.",
              ].map((item, index) => (
                <div key={item} className="flex gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef2eb] text-[10px] font-medium text-[#617653]">
                    {index + 1}
                  </span>
                  <p className="text-xs leading-5 text-[#78837a]">{item}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#e5e8e1] bg-white p-5">
            <div className="flex items-center gap-2">
              <Clock3 size={16} className="text-[#82917f]" />
              <h3 className="text-xs font-semibold text-[#354238]">
                Sample conversation
              </h3>
            </div>
            <div className="mt-4 space-y-4">
              {sampleConversation.map((item, index) => (
                <div key={index}>
                  <p className="mb-1 text-[10px] font-medium text-[#89928b]">
                    {item.sender}
                  </p>
                  <div className="rounded-md bg-[#f7f8f4] p-3">
                    <p className="text-xs leading-5 text-[#647168]">
                      {item.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#e5e8e1] bg-[#fafbf8] p-4">
            <div className="flex items-center gap-2">
              <Send size={14} className="text-[#82917f]" />
              <p className="text-xs font-medium text-[#526057]">
                Designed for support teams
              </p>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#89928b]">
              Copilot helps agents draft, understand, and review customer
              conversations in one workspace.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}