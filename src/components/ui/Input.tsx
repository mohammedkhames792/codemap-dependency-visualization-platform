import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

const fieldBase =
  "w-full rounded-lg border bg-app/60 text-sm text-fg placeholder:text-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary disabled:opacity-50";

interface FieldShellProps {
  label?: string;
  error?: string;
  hint?: string;
  htmlFor?: string;
  children: ReactNode;
  labelAside?: ReactNode;
}

export function FieldShell({ label, error, hint, htmlFor, children, labelAside }: FieldShellProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={htmlFor} className="text-xs font-medium text-muted">
            {label}
          </label>
          {labelAside}
        </div>
      )}
      {children}
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-subtle">{hint}</p>
      )}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  labelAside?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, leftIcon, rightSlot, labelAside, className, id, ...rest },
  ref
) {
  return (
    <FieldShell label={label} error={error} hint={hint} htmlFor={id} labelAside={labelAside}>
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-subtle">{leftIcon}</span>}
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error}
          className={cn(fieldBase, "h-10 px-3", leftIcon && "pl-10", rightSlot && "pr-11", error ? "border-danger/70" : "border-line", className)}
          {...rest}
        />
        {rightSlot && <span className="absolute right-1.5 top-1/2 -translate-y-1/2">{rightSlot}</span>}
      </div>
    </FieldShell>
  );
});

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, error, className, id, children, ...rest }, ref) {
  return (
    <FieldShell label={label} error={error} htmlFor={id}>
      <select ref={ref} id={id} className={cn(fieldBase, "h-10 border-line px-3", className)} {...rest}>
        {children}
      </select>
    </FieldShell>
  );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, className, id, ...rest }, ref) {
  return (
    <FieldShell label={label} error={error} htmlFor={id}>
      <textarea ref={ref} id={id} rows={3} className={cn(fieldBase, "resize-none px-3 py-2", error ? "border-danger/70" : "border-line", className)} {...rest} />
    </FieldShell>
  );
});
