
import { useEffect, useState } from 'react'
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
  Monitor,
} from 'lucide-react'

type SettingsTab =
  | 'workspace'
  | 'profile'
  | 'notifications'
  | 'security'
  | 'appearance'

type Preferences = {
  workspaceName: string
  companyEmail: string
  timezone: string
  fullName: string
  email: string
  role: string
  ticketAssigned: boolean
  ticketReplies: boolean
  dailySummary: boolean
  productUpdates: boolean
  theme: 'light' | 'dark' | 'system'
  compactMode: boolean
}

const defaultPreferences: Preferences = {
  workspaceName: 'Acme Workspace',
  companyEmail: 'support@acme.com',
  timezone: 'Asia/Karachi',
  fullName: 'Jordan Davis',
  email: 'jordan@acme.com',
  role: 'Administrator',
  ticketAssigned: true,
  ticketReplies: true,
  dailySummary: false,
  productUpdates: false,
  theme: 'light',
  compactMode: false,
}

const tabs: {
  id: SettingsTab
  label: string
  description: string
  icon: typeof Building2
}[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    description: 'Company and workspace details',
    icon: Building2,
  },
  {
    id: 'profile',
    label: 'Profile',
    description: 'Your personal information',
    icon: UserRound,
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Manage your notifications',
    icon: Bell,
  },
  {
    id: 'security',
    label: 'Security',
    description: 'Account security and access',
    icon: ShieldCheck,
  },
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Customize your workspace',
    icon: Palette,
  },
]

function SectionHeading({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-[#243B32]">{title}</h2>
      <p className="mt-1 text-sm text-[#858B84]">{description}</p>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[#424A43]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#E5E7E1] bg-white px-3.5 py-2.5 text-sm text-[#243B32] outline-none transition focus:border-[#82977C] focus:ring-2 focus:ring-[#82977C]/15"
      />
    </label>
  )
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string
  description: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#ECEEE9] py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-[#343D36]">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[#858B84]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? 'bg-[#526D59]' : 'bg-[#D8DCD5]'
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
            checked ? 'left-6' : 'left-1'
          }`}
        />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('workspace')
  const [saved, setSaved] = useState(false)

  const [preferences, setPreferences] = useState<Preferences>(() => {
    try {
      const stored = localStorage.getItem('pulsedesk-settings')
      return stored
        ? { ...defaultPreferences, ...JSON.parse(stored) }
        : defaultPreferences
    } catch {
      return defaultPreferences
    }
  })
  
useEffect(() => {
  const root = document.documentElement
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const applyTheme = () => {
    const shouldUseDark =
      preferences.theme === 'dark' ||
      (preferences.theme === 'system' && mediaQuery.matches)

    root.setAttribute('data-theme', shouldUseDark ? 'dark' : 'light')
  }

  applyTheme()

  mediaQuery.addEventListener('change', applyTheme)

  return () => {
    mediaQuery.removeEventListener('change', applyTheme)
  }
}, [preferences.theme])


  useEffect(() => {
    if (!saved) return

    const timeout = window.setTimeout(() => setSaved(false), 2500)
    return () => window.clearTimeout(timeout)
  }, [saved])

  const update = <K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }))
    setSaved(false)
  }

  const saveSettings = () => {
    try {
      localStorage.setItem(
        'pulsedesk-settings',
        JSON.stringify(preferences),
      )
      setSaved(true)
    } catch {
      alert('Unable to save settings in this browser.')
    }
  }

  const activeTabInfo = tabs.find((tab) => tab.id === activeTab)!

  return (
    <div className="mx-auto max-w-[1200px] pb-10">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-[#879184]">
            Workspace configuration
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#243B32]">
            Settings
          </h1>
          <p className="mt-1.5 text-sm text-[#858B84]">
            Manage your workspace, account and preferences.
          </p>
        </div>

        <button
          onClick={saveSettings}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#243B32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#344F42]"
        >
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saved ? 'Changes saved' : 'Save changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-[#E8EAE4] bg-white p-2">
          <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9A9F98]">
            Preferences
          </p>

          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-w-fit items-center gap-3 rounded-lg px-3 py-3 text-left transition lg:w-full ${
                    isActive
                      ? 'bg-[#EDF1EA] text-[#243B32]'
                      : 'text-[#737B73] hover:bg-[#F7F8F5]'
                  }`}
                >
                  <Icon size={17} />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        <main className="min-w-0 rounded-xl border border-[#E8EAE4] bg-white p-5 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-[#ECEEE9] pb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF1EA] text-[#526D59]">
              <activeTabInfo.icon size={19} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#243B32]">
                {activeTabInfo.label}
              </h2>
              <p className="text-xs text-[#858B84]">
                {activeTabInfo.description}
              </p>
            </div>
          </div>

          {activeTab === 'workspace' && (
            <section>
              <SectionHeading
                title="Workspace details"
                description="Basic information about your organization."
              />

              <div className="max-w-xl space-y-5">
                <Field
                  label="Workspace name"
                  value={preferences.workspaceName}
                  onChange={(value) => update('workspaceName', value)}
                  placeholder="Your workspace name"
                />

                <Field
                  label="Company email"
                  value={preferences.companyEmail}
                  onChange={(value) => update('companyEmail', value)}
                  type="email"
                  placeholder="support@company.com"
                />

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#424A43]">
                    Timezone
                  </span>
                  <select
                    value={preferences.timezone}
                    onChange={(event) =>
                      update('timezone', event.target.value)
                    }
                    className="w-full rounded-lg border border-[#E5E7E1] bg-white px-3.5 py-2.5 text-sm text-[#243B32] outline-none focus:border-[#82977C]"
                  >
                    <option value="Asia/Karachi">Pakistan (UTC+05:00)</option>
                    <option value="Asia/Dubai">Dubai (UTC+04:00)</option>
                    <option value="Europe/London">London</option>
                    <option value="America/New_York">New York</option>
                    <option value="Asia/Kolkata">India (UTC+05:30)</option>
                  </select>
                </label>
              </div>
            </section>
          )}

          {activeTab === 'profile' && (
            <section>
              <SectionHeading
                title="Personal information"
                description="Update the information associated with your account."
              />

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E9EEE6] text-lg font-semibold text-[#526D59]">
                  {preferences.fullName
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#243B32]">
                    {preferences.fullName || 'Your name'}
                  </p>
                  <p className="mt-1 text-xs text-[#858B84]">
                    {preferences.role}
                  </p>
                </div>
              </div>

              <div className="max-w-xl space-y-5">
                <Field
                  label="Full name"
                  value={preferences.fullName}
                  onChange={(value) => update('fullName', value)}
                  placeholder="Your full name"
                />

                <Field
                  label="Email address"
                  value={preferences.email}
                  onChange={(value) => update('email', value)}
                  type="email"
                  placeholder="you@example.com"
                />

                <Field
                  label="Role"
                  value={preferences.role}
                  onChange={(value) => update('role', value)}
                  placeholder="Your role"
                />
              </div>
            </section>
          )}

          {activeTab === 'notifications' && (
            <section>
              <SectionHeading
                title="Notification preferences"
                description="Choose which updates you want to receive."
              />

              <div className="max-w-2xl">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#929990]">
                  Ticket activity
                </p>

                <Toggle
                  title="Ticket assigned to you"
                  description="Get notified when a ticket is assigned to your account."
                  checked={preferences.ticketAssigned}
                  onChange={(value) => update('ticketAssigned', value)}
                />

                <Toggle
                  title="New ticket replies"
                  description="Receive updates when customers reply to your tickets."
                  checked={preferences.ticketReplies}
                  onChange={(value) => update('ticketReplies', value)}
                />

                <div className="mb-2 mt-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#929990]">
                    Workspace updates
                  </p>
                </div>

                <Toggle
                  title="Daily summary"
                  description="Receive a daily overview of your support activity."
                  checked={preferences.dailySummary}
                  onChange={(value) => update('dailySummary', value)}
                />

                <Toggle
                  title="Product updates"
                  description="Receive news about new features and improvements."
                  checked={preferences.productUpdates}
                  onChange={(value) => update('productUpdates', value)}
                />
              </div>
            </section>
          )}

          {activeTab === 'security' && (
            <section>
              <SectionHeading
                title="Security and access"
                description="Review the security options for your account."
              />

              <div className="max-w-2xl space-y-4">
                <div className="flex items-start gap-4 rounded-xl border border-[#E8EAE4] p-4">
                  <div className="rounded-lg bg-[#F1F3EF] p-2.5 text-[#526D59]">
                    <LockKeyhole size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#343D36]">
                      Password
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#858B84]">
                      Password management requires a connected authentication
                      service.
                    </p>
                    <span className="mt-3 inline-flex rounded-md bg-[#F5F5F0] px-2 py-1 text-[10px] font-medium text-[#777F75]">
                      Not connected
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-[#E8EAE4] p-4">
                  <div className="rounded-lg bg-[#F1F3EF] p-2.5 text-[#526D59]">
                    <ShieldCheck size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#343D36]">
                      Two-factor authentication
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#858B84]">
                      Two-factor authentication will be available after backend
                      authentication is implemented.
                    </p>
                    <span className="mt-3 inline-flex rounded-md bg-[#F5F5F0] px-2 py-1 text-[10px] font-medium text-[#777F75]">
                      Coming with backend
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-lg bg-[#F5F6F2] p-4">
                  <Info size={17} className="mt-0.5 shrink-0 text-[#71816E]" />
                  <p className="text-xs leading-5 text-[#737B73]">
                    This is a frontend demonstration. No real password,
                    authentication or session changes are performed here.
                  </p>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'appearance' && (
            <section>
              <SectionHeading
                title="Appearance preferences"
                description="Choose how you prefer to view your workspace."
              />

              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-medium text-[#424A43]">
                  Theme preference
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { value: 'light', label: 'Light', icon: Monitor },
                    { value: 'dark', label: 'Dark', icon: Monitor },
                    { value: 'system', label: 'System', icon: Monitor },
                  ].map((option) => {
                    const Icon = option.icon
                    const selected = preferences.theme === option.value

                    return (
                      <button
                        key={option.value}
                        onClick={() =>
                          update(
                            'theme',
                            option.value as Preferences['theme'],
                          )
                        }
                        className={`rounded-xl border p-4 text-left transition ${
                          selected
                            ? 'border-[#526D59] bg-[#F1F4EF]'
                            : 'border-[#E8EAE4] hover:border-[#B8C2B4]'
                        }`}
                      >
                        <Icon
                          size={20}
                          className={
                            selected ? 'text-[#526D59]' : 'text-[#858B84]'
                          }
                        />
                        <p className="mt-3 text-sm font-medium text-[#343D36]">
                          {option.label}
                        </p>
                        {selected && (
                          <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#526D59]">
                            <Check size={13} /> Selected
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-7 border-t border-[#ECEEE9] pt-5">
                  <Toggle
                    title="Compact layout"
                    description="Use a more condensed layout for workspace content."
                    checked={preferences.compactMode}
                    onChange={(value) => update('compactMode', value)}
                  />
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-lg bg-[#F5F6F2] p-4">
                  <Info size={17} className="mt-0.5 shrink-0 text-[#71816E]" />
                  <p className="text-xs leading-5 text-[#737B73]">
                    These are saved appearance preferences. Applying global
                    dark mode and compact styling across the application
                    requires additional theme integration.
                  </p>
                </div>
              </div>
            </section>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#ECEEE9] pt-5">
            <p className="text-xs text-[#9A9F98]">
              Changes are saved locally in this browser.
            </p>

            <button
              onClick={saveSettings}
              className="inline-flex items-center gap-2 rounded-lg bg-[#243B32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#344F42]"
            >
              {saved ? <Check size={15} /> : <Save size={15} />}
              {saved ? 'Saved' : 'Save changes'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
