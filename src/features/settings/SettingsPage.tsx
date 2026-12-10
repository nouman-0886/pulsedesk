
import { useEffect, useState } from "react";
import {
  Building2,
  UserRound,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Check,
  Info,
  LockKeyhole,
  Sun,
  Moon,
  Monitor,
  ChevronRight,
} from "lucide-react";

type SettingsTab =
  | "workspace"
  | "profile"
  | "notifications"
  | "security"
  | "appearance";

type Preferences = {
  workspaceName: string;
  companyEmail: string;
  timezone: string;
  fullName: string;
  email: string;
  role: string;
  ticketAssigned: boolean;
  ticketReplies: boolean;
  dailySummary: boolean;
  productUpdates: boolean;
  theme: "light" | "dark" | "system";
  compactMode: boolean;
};

const defaultPreferences: Preferences = {
  workspaceName: "Acme Workspace",
  companyEmail: "support@acme.com",
  timezone: "Asia/Karachi",
  fullName: "Jordan Davis",
  email: "jordan@acme.com",
  role: "Administrator",
  ticketAssigned: true,
  ticketReplies: true,
  dailySummary: false,
  productUpdates: false,
  theme: "light",
  compactMode: false,
};

const tabs: {
  id: SettingsTab;
  label: string;
  description: string;
  icon: typeof Building2;
}[] = [
  {
    id: "workspace",
    label: "Workspace",
    description: "Company and workspace details",
    icon: Building2,
  },
  {
    id: "profile",
    label: "Profile",
    description: "Your personal information",
    icon: UserRound,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Manage your notifications",
    icon: Bell,
  },
  {
    id: "security",
    label: "Security",
    description: "Account security and access",
    icon: ShieldCheck,
  },
  {
    id: "appearance",
    label: "Appearance",
    description: "Customize your workspace",
    icon: Palette,
  },
];

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h3 className="text-base font-semibold text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-5 text-[var(--text-secondary)]">
        {description}
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--brand)]"
      />
    </label>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] py-4 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--text-primary)]">
          {title}
        </p>
        <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[var(--brand)]" : "bg-[var(--border)]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("workspace");
  const [saved, setSaved] = useState(false);

  const [preferences, setPreferences] = useState<Preferences>(() => {
    try {
      const stored = localStorage.getItem("pulsedesk-settings");
      return stored
        ? { ...defaultPreferences, ...JSON.parse(stored) }
        : defaultPreferences;
    } catch {
      return defaultPreferences;
    }
  });

  // Apply theme immediately when the preference changes.
  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const shouldUseDark =
        preferences.theme === "dark" ||
        (preferences.theme === "system" && mediaQuery.matches);

      root.setAttribute("data-theme", shouldUseDark ? "dark" : "light");
    };

    applyTheme();
    mediaQuery.addEventListener("change", applyTheme);

    return () => {
      mediaQuery.removeEventListener("change", applyTheme);
    };
  }, [preferences.theme]);

  useEffect(() => {
    if (!saved) return;

    const timeout = window.setTimeout(() => setSaved(false), 2500);
    return () => window.clearTimeout(timeout);
  }, [saved]);

  const update = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    try {
      localStorage.setItem(
        "pulsedesk-settings",
        JSON.stringify(preferences),
      );
      setSaved(true);
    } catch {
      alert("Unable to save settings in this browser.");
    }
  };

  const activeTabInfo = tabs.find((tab) => tab.id === activeTab)!;
  const ActiveIcon = activeTabInfo.icon;

  const initials = preferences.fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs text-[var(--text-muted)]">
            Workspace <span className="mx-1">/</span> Configuration
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Settings
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage your workspace, account and preferences.
          </p>
        </div>

        <button
          type="button"
          onClick={saveSettings}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)]"
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? "Changes saved" : "Save changes"}
        </button>
      </div>

      {/* Settings layout */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
        {/* Navigation */}
        <aside className="h-fit rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2">
          <p className="px-3 pb-2 pt-2 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Preferences
          </p>

          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-fit items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors lg:w-full ${
                    isActive
                      ? "bg-[var(--surface-muted)] text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  <Icon size={17} className="shrink-0" />
                  <span className="text-sm font-medium">{tab.label}</span>
                  {isActive && (
                    <ChevronRight
                      size={14}
                      className="ml-auto hidden lg:block text-[var(--text-muted)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <main className="min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          {/* Section header */}
          <div className="flex items-center gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--text-secondary)]">
              <ActiveIcon size={19} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                {activeTabInfo.label}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {activeTabInfo.description}
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* Workspace */}
            {activeTab === "workspace" && (
              <section>
                <SectionHeading
                  title="Workspace details"
                  description="Basic information about your organization."
                />

                <div className="max-w-xl space-y-5">
                  <Field
                    label="Workspace name"
                    value={preferences.workspaceName}
                    onChange={(value) => update("workspaceName", value)}
                    placeholder="Your workspace name"
                  />

                  <Field
                    label="Company email"
                    value={preferences.companyEmail}
                    onChange={(value) => update("companyEmail", value)}
                    type="email"
                    placeholder="support@company.com"
                  />

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                      Timezone
                    </span>
                    <select
                      value={preferences.timezone}
                      onChange={(event) =>
                        update("timezone", event.target.value)
                      }
                      className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)]"
                    >
                      <option value="Asia/Karachi">
                        Pakistan (UTC+05:00)
                      </option>
                      <option value="Asia/Dubai">Dubai (UTC+04:00)</option>
                      <option value="Europe/London">London</option>
                      <option value="America/New_York">New York</option>
                      <option value="Asia/Kolkata">
                        India (UTC+05:30)
                      </option>
                    </select>
                  </label>
                </div>
              </section>
            )}

            {/* Profile */}
            {activeTab === "profile" && (
              <section>
                <SectionHeading
                  title="Personal information"
                  description="Update the information associated with your account."
                />

                <div className="mb-7 flex items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-lg font-semibold text-[var(--text-primary)]">
                    {initials || "JD"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {preferences.fullName || "Your name"}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {preferences.role}
                    </p>
                  </div>
                </div>

                <div className="max-w-xl space-y-5">
                  <Field
                    label="Full name"
                    value={preferences.fullName}
                    onChange={(value) => update("fullName", value)}
                    placeholder="Your full name"
                  />

                  <Field
                    label="Email address"
                    value={preferences.email}
                    onChange={(value) => update("email", value)}
                    type="email"
                    placeholder="you@example.com"
                  />

                  <Field
                    label="Role"
                    value={preferences.role}
                    onChange={(value) => update("role", value)}
                    placeholder="Your role"
                  />
                </div>
              </section>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <section>
                <SectionHeading
                  title="Notification preferences"
                  description="Choose which updates you want to receive."
                />

                <div className="max-w-2xl">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Ticket activity
                  </p>

                  <Toggle
                    title="Ticket assigned to you"
                    description="Get notified when a ticket is assigned to your account."
                    checked={preferences.ticketAssigned}
                    onChange={(value) => update("ticketAssigned", value)}
                  />

                  <Toggle
                    title="New ticket replies"
                    description="Receive updates when customers reply to your tickets."
                    checked={preferences.ticketReplies}
                    onChange={(value) => update("ticketReplies", value)}
                  />

                  <p className="mb-1 mt-7 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    Workspace updates
                  </p>

                  <Toggle
                    title="Daily summary"
                    description="Receive a daily overview of your support activity."
                    checked={preferences.dailySummary}
                    onChange={(value) => update("dailySummary", value)}
                  />

                  <Toggle
                    title="Product updates"
                    description="Receive news about new features and improvements."
                    checked={preferences.productUpdates}
                    onChange={(value) => update("productUpdates", value)}
                  />
                </div>
              </section>
            )}

            {/* Security */}
            {activeTab === "security" && (
              <section>
                <SectionHeading
                  title="Security and access"
                  description="Review the security options for your account."
                />

                <div className="max-w-2xl space-y-3">
                  <div className="flex items-start gap-4 rounded-xl border border-[var(--border)] p-4">
                    <div className="rounded-lg bg-[var(--surface-muted)] p-2.5 text-[var(--text-secondary)]">
                      <LockKeyhole size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        Password
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                        Password management requires a connected
                        authentication service.
                      </p>
                      <span className="mt-3 inline-flex rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-muted)]">
                        Not connected
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-xl border border-[var(--border)] p-4">
                    <div className="rounded-lg bg-[var(--surface-muted)] p-2.5 text-[var(--text-secondary)]">
                      <ShieldCheck size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        Two-factor authentication
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                        Two-factor authentication will be available after
                        backend authentication is implemented.
                      </p>
                      <span className="mt-3 inline-flex rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-muted)]">
                        Coming with backend
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                    <Info
                      size={17}
                      className="mt-0.5 shrink-0 text-[var(--text-secondary)]"
                    />
                    <p className="text-xs leading-5 text-[var(--text-secondary)]">
                      This is a frontend demonstration. No real password,
                      authentication or session changes are performed here.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Appearance */}
            {activeTab === "appearance" && (
              <section>
                <SectionHeading
                  title="Appearance preferences"
                  description="Choose how you prefer to view your workspace."
                />

                <div className="max-w-2xl">
                  <p className="mb-3 text-sm font-medium text-[var(--text-primary)]">
                    Theme preference
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      {
                        value: "light",
                        label: "Light",
                        description: "Bright workspace",
                        icon: Sun,
                      },
                      {
                        value: "dark",
                        label: "Dark",
                        description: "Low-light workspace",
                        icon: Moon,
                      },
                      {
                        value: "system",
                        label: "System",
                        description: "Follow device settings",
                        icon: Monitor,
                      },
                    ].map((option) => {
                      const Icon = option.icon;
                      const selected = preferences.theme === option.value;

                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() =>
                            update(
                              "theme",
                              option.value as Preferences["theme"],
                            )
                          }
                          aria-pressed={selected}
                          className={`rounded-xl border p-4 text-left transition-colors ${
                            selected
                              ? "border-[var(--brand)] bg-[var(--surface-muted)]"
                              : "border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-muted)]"
                          }`}
                        >
                          <Icon
                            size={19}
                            className="text-[var(--text-secondary)]"
                          />

                          <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                            {option.label}
                          </p>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">
                            {option.description}
                          </p>

                          {selected && (
                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                              <Check size={13} />
                              Selected
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 border-t border-[var(--border)] pt-5">
                    <Toggle
                      title="Compact layout"
                      description="Save your preference for a more condensed workspace layout."
                      checked={preferences.compactMode}
                      onChange={(value) => update("compactMode", value)}
                    />
                  </div>

                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4">
                    <Info
                      size={17}
                      className="mt-0.5 shrink-0 text-[var(--text-secondary)]"
                    />
                    <p className="text-xs leading-5 text-[var(--text-secondary)]">
                      Theme changes apply immediately. Your selected
                      preferences are stored locally when you save. Compact
                      spacing has not yet been integrated across all pages.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col justify-between gap-3 border-t border-[var(--border)] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-xs text-[var(--text-muted)]">
              Changes are saved locally in this browser.
            </p>

            <button
              type="button"
              onClick={saveSettings}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)]"
            >
              {saved ? <Check size={15} /> : <Save size={15} />}
              {saved ? "Saved" : "Save changes"}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
