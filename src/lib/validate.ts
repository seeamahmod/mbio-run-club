export type Errors<T> = Partial<Record<keyof T, string>>;

export const need = (value: string, message: string) => (value.trim() ? undefined : message);
export const checkName = (v: string) => need(v, "Please tell us your name.");
export const checkEmail = (v: string) =>
  need(v, "Please add an email address.") ?? (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? undefined : "That email does not look complete.");

/** Drops the fields that are fine, so an empty object means the form can go. */
export function clean<T extends object>(errors: Errors<T>): Errors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as Errors<T>;
}

/** Moves the reader to the first field with a problem, once React has drawn the messages. */
export const focusFirstError = (form: HTMLElement | null) =>
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"] input, input[aria-invalid="true"], select[aria-invalid="true"], textarea[aria-invalid="true"]')?.focus());
