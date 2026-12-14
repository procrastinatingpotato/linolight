"use client";

export function QtyStepper({
  value,
  onChange,
  label,
  small = false,
  min = 1,
  max = 10,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  small?: boolean;
  min?: number;
  max?: number;
}) {
  return (
    <div className={`qty${small ? " qty--small" : ""}`} role="group" aria-label={`Quantity of ${label}`}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(value - 1)} disabled={value <= min && min > 0 && !small}>
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)} disabled={value >= max}>
        +
      </button>
    </div>
  );
}
