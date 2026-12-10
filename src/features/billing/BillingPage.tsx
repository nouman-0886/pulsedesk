
import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  CreditCard,
  Download,
  FileText,
  HardDrive,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";

type Plan = {
  name: string;
  price: number;
  description: string;
  features: string[];
  recommended?: boolean;
};

type Invoice = {
  id: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed";
};

const plans: Plan[] = [
  {
    name: "Starter",
    price: 29,
    description: "For small support teams getting started.",
    features: [
      "Up to 3 agents",
      "1,000 conversations / month",
      "Basic reporting",
      "Email support",
    ],
  },
  {
    name: "Growth",
    price: 79,
    description: "For growing teams scaling customer support.",
    features: [
      "Up to 10 agents",
      "5,000 conversations / month",
      "Advanced analytics",
      "AI Copilot",
      "Priority support",
    ],
    recommended: true,
  },
  {
    name: "Enterprise",
    price: 199,
    description: "For larger teams with advanced needs.",
    features: [
      "Unlimited agents",
      "Unlimited conversations",
      "Custom reporting",
      "Advanced permissions",
      "Dedicated support",
    ],
  },
];

const initialInvoices: Invoice[] = [
  { id: "INV-2026-008", date: "Dec 01, 2026", amount: 79, status: "Paid" },
  { id: "INV-2026-007", date: "Nov 01, 2026", amount: 79, status: "Paid" },
  { id: "INV-2026-006", date: "Oct 01, 2026", amount: 79, status: "Paid" },
  { id: "INV-2026-005", date: "Sep 01, 2026", amount: 79, status: "Paid" },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      {eyebrow && (
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-[var(--accent)]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        {title}
      </h2>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}

function UsageItem({
  icon: Icon,
  label,
  used,
  total,
  unit,
}: {
  icon: typeof Users;
  label: string;
  used: number;
  total: number;
  unit: string;
}) {
  const percentage = Math.min((used / total) * 100, 100);
  const isNearLimit = percentage >= 80;

  return (
    <div className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--brand)]">
            <Icon size={17} />
          </div>
          <span className="text-sm font-medium text-[var(--text-primary)]">
            {label}
          </span>
        </div>
        <span
          className={`text-xs font-medium ${
            isNearLimit
              ? "text-[var(--accent)]"
              : "text-[var(--text-secondary)]"
          }`}
        >
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between gap-2">
        <p className="text-xl font-semibold tabular-nums text-[var(--text-primary)]">
          {used.toLocaleString()}
          <span className="ml-1 text-xs font-normal text-[var(--text-muted)]">
            {unit}
          </span>
        </p>
        <p className="text-xs text-[var(--text-secondary)]">
          of {total.toLocaleString()}
        </p>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            isNearLimit ? "bg-[var(--accent)]" : "bg-[var(--brand)]"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState("Growth");
  const [billingCycle, setBillingCycle] = useState<"Monthly" | "Yearly">(
    "Monthly",
  );
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Growth");
  const [paymentLastFour, setPaymentLastFour] = useState("4242");
  const [paymentInput, setPaymentInput] = useState("");

  const activePlan = plans.find((plan) => plan.name === currentPlan)!;
  const selectedPlanInfo = plans.find((plan) => plan.name === selectedPlan)!;

  const getPrice = (plan: Plan) =>
    billingCycle === "Yearly"
      ? Math.round(plan.price * 0.8)
      : plan.price;

  const currentPrice = getPrice(activePlan);

  const downloadInvoice = (invoice: Invoice) => {
    const content = [
      "PulseDesk Invoice",
      "-------------------------",
      `Invoice: ${invoice.id}`,
      `Date: ${invoice.date}`,
      `Amount: ${formatCurrency(invoice.amount)}`,
      `Status: ${invoice.status}`,
      "",
      "Demonstration invoice — not a tax or payment-provider document.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${invoice.id}.txt`;
    link.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadAllInvoices = () => {
    const rows = [
      ["Invoice ID", "Date", "Amount", "Status"],
      ...initialInvoices.map((invoice) => [
        invoice.id,
        invoice.date,
        String(invoice.amount),
        invoice.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${cell.replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pulsedesk-invoices.csv";
    link.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const savePaymentMethod = () => {
    const digits = paymentInput.replace(/\D/g, "");

    if (digits.length !== 4) return;

    setPaymentLastFour(digits);
    setPaymentInput("");
    setShowPaymentModal(false);
  };

  const confirmPlanChange = () => {
    setCurrentPlan(selectedPlan);
    setShowPlanModal(false);
  };

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-7 pb-10 pd-page-enter">
      {/* Header */}
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-[var(--text-muted)]">
            Workspace <span className="mx-1">/</span> Administration
          </p>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Billing & Plans
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
            Manage your subscription, monitor usage and review billing
            activity.
          </p>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
          {(["Monthly", "Yearly"] as const).map((cycle) => (
            <button
              key={cycle}
              type="button"
              onClick={() => setBillingCycle(cycle)}
              aria-pressed={billingCycle === cycle}
              className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                billingCycle === cycle
                  ? "bg-[var(--brand)] text-[var(--text-inverse)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {cycle}
              {cycle === "Yearly" && (
                <span className="ml-1.5 text-[12px] opacity-80">
                  −20%
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      {/* Subscription overview */}
      <section className="pd-hero-surface overflow-hidden rounded-2xl">
        <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-white/80">
                Current subscription
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#9ff3c8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3ef0a1]" />
                Active
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <h2 className="text-3xl font-semibold tracking-tight">
                {currentPlan}
              </h2>
              <span className="text-sm text-white/60">Plan</span>
            </div>

            <p className="mt-2 max-w-lg text-sm leading-6 text-white/65">
              {activePlan.description}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
              <div>
                <p className="text-[12px] uppercase tracking-wider text-white/50">
                  Next billing date
                </p>
                <p className="mt-1.5 text-sm font-medium">
                  January 01, 2027
                </p>
              </div>

              <div>
                <p className="text-[12px] uppercase tracking-wider text-white/50">
                  Billing cycle
                </p>
                <p className="mt-1.5 text-sm font-medium">{billingCycle}</p>
              </div>

              <div>
                <p className="text-[12px] uppercase tracking-wider text-white/50">
                  Monthly equivalent
                </p>
                <p className="mt-1.5 text-sm font-medium">
                  {formatCurrency(currentPrice)}
                  <span className="ml-1 text-xs font-normal text-white/50">
                    / month
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:min-w-[180px] lg:flex-col">
            <button
              type="button"
              onClick={() => {
                setSelectedPlan(currentPlan);
                setShowPlanModal(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#0c241d] transition hover:bg-[#e6f5ee] active:scale-[0.98]"
            >
              Manage plan
              <ArrowUpRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => setShowPaymentModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <CreditCard size={16} />
              Update payment
            </button>
          </div>
        </div>
      </section>

      {/* Usage */}
      <section>
        <SectionTitle
          eyebrow="Consumption"
          title="Usage overview"
          description="Monitor your workspace consumption for this billing period."
        />

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--text-secondary)]">
            Current billing period
          </p>
          <span className="text-xs text-[var(--text-muted)]">
            December 01 – December 31, 2026
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <UsageItem
            icon={Users}
            label="Agent seats"
            used={8}
            total={currentPlan === "Starter" ? 3 : currentPlan === "Growth" ? 10 : 100}
            unit="agents"
          />
          <UsageItem
            icon={MessageSquare}
            label="Conversations"
            used={3240}
            total={currentPlan === "Starter" ? 1000 : currentPlan === "Growth" ? 5000 : 100000}
            unit="chats"
          />
          <UsageItem
            icon={HardDrive}
            label="File storage"
            used={6.8}
            total={currentPlan === "Starter" ? 5 : 10}
            unit="GB"
          />
          <UsageItem
            icon={Sparkles}
            label="AI responses"
            used={1840}
            total={currentPlan === "Starter" ? 500 : currentPlan === "Growth" ? 3000 : 10000}
            unit="responses"
          />
        </div>
      </section>

      {/* Plans */}
      <section>
        <SectionTitle
          eyebrow="Subscription options"
          title="Available plans"
          description="Compare plans and select the right fit for your support team."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const selected = currentPlan === plan.name;
            const price = getPrice(plan);

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  selected
                    ? "border-[var(--brand)] bg-[var(--surface-muted)]"
                    : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute right-4 top-4 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--accent)]">
                    RECOMMENDED
                  </span>
                )}

                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 min-h-10 max-w-[240px] text-xs leading-5 text-[var(--text-secondary)]">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {formatCurrency(price)}
                  </span>
                  <span className="ml-1 text-xs text-[var(--text-muted)]">
                    / month
                  </span>
                  {billingCycle === "Yearly" && (
                    <p className="mt-1 text-xs text-[var(--success)]">
                      20% annual discount applied
                    </p>
                  )}
                </div>

                <div className="my-5 h-px bg-[var(--border)]" />

                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[var(--success)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  disabled={selected}
                  onClick={() => {
                    setSelectedPlan(plan.name);
                    setShowPlanModal(true);
                  }}
                  className={`mt-6 w-full rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    selected
                      ? "cursor-default border border-[var(--border)] text-[var(--text-secondary)]"
                      : "bg-[var(--brand)] text-[var(--text-inverse)] hover:bg-[var(--brand-hover)]"
                  }`}
                >
                  {selected ? "Current plan" : "Choose plan"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Payment and billing details */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <SectionTitle
            eyebrow="Payment"
            title="Payment method"
            description="Your default payment method for subscription charges."
          />

          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]">
                <CreditCard size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Visa ending in {paymentLastFour}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Default payment method
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-[var(--surface)] px-2.5 py-1 text-[12px] font-medium text-[var(--success)]">
              Default
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowPaymentModal(true)}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition hover:text-[var(--brand)]"
          >
            <Plus size={16} />
            Update payment method
          </button>
        </div>

        <div className="pd-surface rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <SectionTitle
            eyebrow="Workspace"
            title="Billing information"
            description="Details associated with your workspace invoices."
          />

          <div className="space-y-4">
            {[
              ["Workspace", "PulseDesk Workspace"],
              ["Billing email", "billing@pulsedesk.example"],
              ["Currency", "USD — US Dollar"],
              ["Billing address", "Not provided"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-3"
              >
                <span className="text-xs text-[var(--text-secondary)]">
                  {label}
                </span>
                <span className="text-right text-xs font-medium text-[var(--text-primary)]">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 flex items-center gap-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
            <ShieldCheck size={15} />
            Billing information is demonstration data.
          </p>
        </div>
      </section>

      {/* Invoice history */}
      <section className="pd-surface overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
          <SectionTitle
            eyebrow="Documents"
            title="Billing history"
            description="Review and download previous invoice records."
          />

          <button
            type="button"
            onClick={downloadAllInvoices}
            className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
          >
            <Download size={15} />
            Export all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-[var(--surface-muted)]">
              <tr>
                {["Invoice", "Date", "Amount", "Status", ""].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3 text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {initialInvoices.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-t border-[var(--border)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <FileText
                        size={16}
                        className="text-[var(--text-muted)]"
                      />
                      <span className="text-xs font-medium text-[var(--text-primary)]">
                        {invoice.id}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-xs text-[var(--text-secondary)]">
                    {invoice.date}
                  </td>

                  <td className="px-5 py-4 text-xs font-medium text-[var(--text-primary)]">
                    {formatCurrency(invoice.amount)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[12px] font-medium text-[var(--success)]">
                      <Check size={12} />
                      {invoice.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => downloadInvoice(invoice)}
                      title="Download invoice"
                      aria-label={`Download ${invoice.id}`}
                      className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
                    >
                      <ArrowDownToLine size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-3">
          <span className="text-xs text-[var(--text-muted)]">
            Showing {initialInvoices.length} invoices
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            Latest first
          </span>
        </div>
      </section>

      {/* Payment modal */}
      {showPaymentModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowPaymentModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
            className="pd-surface w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl pd-panel-enter"
          >
            <div className="flex items-center justify-between">
              <h3
                id="payment-modal-title"
                className="text-lg font-semibold text-[var(--text-primary)]"
              >
                Update payment method
              </h3>
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                aria-label="Close payment dialog"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              Enter the last four digits of a sample card to update the
              displayed payment method.
            </p>

            <label
              htmlFor="payment-last-four"
              className="mt-5 block text-xs font-medium text-[var(--text-primary)]"
            >
              Card number (last four digits)
            </label>

            <input
              id="payment-last-four"
              value={paymentInput}
              onChange={(event) =>
                setPaymentInput(
                  event.target.value.replace(/\D/g, "").slice(0, 4),
                )
              }
              placeholder="4242"
              maxLength={4}
              inputMode="numeric"
              className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)]"
            />

            <p className="mt-2 text-[12px] text-[var(--text-muted)]">
              Demo only. No actual card details are collected or processed.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={paymentInput.length !== 4}
                onClick={savePaymentMethod}
                className="rounded-lg pd-button pd-button-primary px-4 py-2 text-sm font-medium text-[var(--text-inverse)] transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save method
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plan modal */}
      {showPlanModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowPlanModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="plan-modal-title"
            className="pd-surface w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl pd-panel-enter"
          >
            <div className="flex items-center justify-between">
              <h3
                id="plan-modal-title"
                className="text-lg font-semibold text-[var(--text-primary)]"
              >
                Change subscription
              </h3>
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                aria-label="Close plan dialog"
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--surface-muted)]"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
              Review your selected plan before confirming the change.
            </p>

            <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <p className="text-xs text-[var(--text-muted)]">
                Selected plan
              </p>
              <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
                {selectedPlanInfo.name}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {formatCurrency(getPrice(selectedPlanInfo))} / month
              </p>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                {selectedPlanInfo.description}
              </p>
            </div>

            <p className="mt-4 rounded-lg border border-[var(--border)] p-3 text-xs leading-5 text-[var(--text-secondary)]">
              This is a frontend demonstration. Confirming updates the
              displayed plan only; it does not create a real subscription.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPlanChange}
                className="rounded-lg pd-button pd-button-primary px-4 py-2 text-sm font-medium text-[var(--text-inverse)] transition"
              >
                Confirm plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
