interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
}

export function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center w-11 h-6 rounded-full border transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
        checked
          ? 'bg-[var(--accent)] border-[var(--accent)]'
          : 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600'
      }`}
    >
      <span
        className={`inline-block w-4.5 h-4.5 rounded-full bg-white transition-transform duration-150 ${
          checked
            ? 'ltr:translate-x-5.5 rtl:-translate-x-5.5'
            : 'ltr:translate-x-0.5 rtl:-translate-x-0.5'
        }`}
      />
    </button>
  );
}
