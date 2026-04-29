import { Mail, Bell, CreditCard, KeyRound, Trash2 } from "lucide-react";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[920px]">
      <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/45">
        Settings
      </p>
      <h1 className="font-display mt-1 text-4xl leading-[1.0] tracking-[-0.02em] sm:text-5xl">
        Your account.
      </h1>

      {/* Profile */}
      <section className="mt-12">
        <h2 className="font-display text-2xl tracking-[-0.01em]">Profile</h2>
        <div className="mt-4 rounded-2xl border border-charcoal/[0.08] bg-card p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Display name" value="Studio Schema" />
            <Field label="Username" value="@studioschema" />
            <Field
              label="Email"
              value="hello@studioschema.studio"
              icon={Mail}
            />
            <Field label="Time zone" value="America / Los Angeles" />
          </div>
        </div>
      </section>

      {/* Plan */}
      <section className="mt-10">
        <h2 className="font-display text-2xl tracking-[-0.01em]">Plan</h2>
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-brand/30 bg-brand/[0.05] p-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
              Current plan
            </p>
            <p className="font-display mt-1 text-2xl tracking-[-0.01em]">
              Premium
            </p>
            <p className="mt-1 text-sm text-charcoal/60">
              $39 / month · Renews May 28
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal/75 hover:border-charcoal/40"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Manage billing
          </button>
        </div>
      </section>

      {/* Notifications */}
      <section className="mt-10">
        <h2 className="font-display text-2xl tracking-[-0.01em]">
          Notifications
        </h2>
        <div className="mt-4 rounded-2xl border border-charcoal/[0.08] bg-card p-6">
          <ToggleRow
            icon={Bell}
            title="New lesson drops"
            description="Email me when a new module ships."
            on
          />
          <ToggleRow
            icon={Bell}
            title="Weekly digest"
            description="Summary of community drops + featured creators."
            on
          />
          <ToggleRow
            icon={Bell}
            title="Cohort reminders"
            description="Live build sessions, monthly office hours."
          />
        </div>
      </section>

      {/* Danger zone */}
      <section className="mt-10">
        <h2 className="font-display text-2xl tracking-[-0.01em]">
          Danger zone
        </h2>
        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-2xl border border-charcoal/[0.08] bg-card px-5 py-4 text-left text-sm hover:border-charcoal/25"
          >
            <span className="flex items-center gap-3 text-charcoal/80">
              <KeyRound className="h-4 w-4" /> Reset password
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-charcoal/45">
              email link
            </span>
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-2xl border border-error/25 bg-error/[0.04] px-5 py-4 text-left text-sm hover:border-error/50"
          >
            <span className="flex items-center gap-3 text-error">
              <Trash2 className="h-4 w-4" /> Delete account
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-error/70">
              irreversible
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: typeof Mail;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-charcoal/45">
        {Icon && <Icon className="h-3 w-3" />}
        {label}
      </div>
      <div className="rounded-lg border border-charcoal/[0.08] bg-paper px-3 py-2 text-sm text-charcoal/85">
        {value}
      </div>
    </div>
  );
}

function ToggleRow({
  icon: Icon,
  title,
  description,
  on,
}: {
  icon: typeof Bell;
  title: string;
  description: string;
  on?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-charcoal/[0.05] py-3 last:border-b-0">
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-4 w-4 text-charcoal/55" />
        <div>
          <p className="text-sm font-medium text-charcoal">{title}</p>
          <p className="text-xs text-charcoal/60">{description}</p>
        </div>
      </div>
      <span
        className={`inline-flex h-6 w-10 items-center rounded-full p-0.5 transition-colors ${
          on ? "bg-brand" : "bg-charcoal/15"
        }`}
        aria-checked={on ?? false}
        role="switch"
      >
        <span
          className={`h-5 w-5 rounded-full bg-cream shadow-sm transition-transform ${
            on ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </span>
    </div>
  );
}
