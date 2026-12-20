import { useLayoutEffect, useRef } from 'react';

interface Props<T extends string> {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}

export function PillSwitch<T extends string>({ label, options, value, onChange }: Props<T>) {
  const group = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const row = group.current!;
    const active = row.querySelector<HTMLButtonElement>('[aria-pressed="true"]')!;
    const measure = () => {
      row.style.setProperty('--x', active.offsetLeft + 'px');
      row.style.setProperty('--y', active.offsetTop + 'px');
      row.style.setProperty('--w', active.offsetWidth + 'px');
      row.style.setProperty('--h', active.offsetHeight + 'px');
      row.dataset.measured = '';
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    row.querySelectorAll('button').forEach(button => observer.observe(button));
    return () => observer.disconnect();
  }, [value]);

  return (
    <div role="group" aria-label={label} className="switch" ref={group}>
      {options.map(option => (
        <button key={option.id} type="button" aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}>{option.label}</button>
      ))}
    </div>
  );
}
