import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Choices, FormResult, TextField } from "../components/Field";
import { Button, Checklist, Eyebrow, QuietButton } from "../components/ui";
import { groups } from "../data/groups";
import { planById, plans } from "../data/plans";
import { checkEmail, checkName, clean, focusFirstError, type Errors } from "../lib/validate";

const steps = ["Membership", "Pace group", "You"] as const;
const blank = { plan: "community", group: "", goal: "", name: "", email: "" };
type Values = typeof blank;

const goals = [
  { value: "first", label: "My first 5K" },
  { value: "regular", label: "Running regularly" },
  { value: "half", label: "A half marathon" },
  { value: "faster", label: "A faster time" },
];

function check(step: number, v: Values): Errors<Values> {
  if (step === 1)
    return clean({
      group: v.group ? undefined : "Please choose a group. The slower one is never wrong.",
      goal: v.plan === "squad" && !v.goal ? "The Race squad needs a goal, even a vague one." : undefined,
    });
  if (step === 2) return clean({ name: checkName(v.name), email: checkEmail(v.email) });
  return {};
}

export function JoinPage() {
  const [params] = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Errors<Values>>({});
  const asked = params.get("plan");

  // The address is read after the first render, because the page is built without it.
  useEffect(() => {
    const plan = planById(asked);
    if (plan) setValues((v) => ({ ...v, plan: plan.id }));
  }, [asked]);

  const set = (key: keyof Values) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const go = (to: number) => {
    setStep(to);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[data-step]")?.focus());
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = check(step, values);
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else if (step < 2) go(step + 1);
    else setDone(true);
  };
  const reset = () => {
    setValues(blank);
    setDone(false);
    setStep(0);
  };

  const plan = planById(values.plan)!;
  const group = groups.find((g) => g.slug === values.group);

  return (
    <section className="pt-10 pb-18 lg:pt-16 lg:pb-30">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[1fr_520px] lg:gap-10 desk:grid-cols-[1fr_620px] desk:gap-16">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <Eyebrow>Join</Eyebrow>
            <h1 className="t-h1 lg:max-desk:text-[48px]">Three questions and you are a runner.</h1>
            <p className="t-lead max-w-[460px] text-slate">You were one before, too. This only tells the captains who to look for on Saturday.</p>
          </div>
          <aside aria-label="Your choice" className="max-w-[460px] rounded-card bg-white p-7">
            <h2 className="t-label">{plan.name}</h2>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="t-num">{plan.price}</span>
              <span className="text-slate">{plan.per}</span>
            </p>
            <Checklist items={plan.features} className="mt-5 gap-2.5" />
            {group && (
              <p className="mt-5 border-t border-line pt-5 text-slate">
                With {group.captain} in the {group.name}, {group.pace} per km.
              </p>
            )}
          </aside>
        </div>
        <div className="self-start rounded-panel bg-white p-6 sm:p-10">
          {done ? (
            <FormResult title={`Karibu, ${values.name.trim()}.`} onReset={reset} resetLabel="Fill it in again">
              <p>
                That would be {plan.name}, {plan.price} {plan.per}, with the {group?.name}.
              </p>
              <p>In a real club, {group?.captain} would write to you now. Here you can close the page and go for a run.</p>
            </FormResult>
          ) : (
            <form ref={form} onSubmit={submit} noValidate className="flex min-h-[460px] flex-col gap-8">
              <ol aria-label="Steps" className="flex gap-2">
                {steps.map((s, i) => (
                  <li key={s} aria-current={i === step ? "step" : undefined} className={`t-small grow border-t-2 pt-3 font-medium ${i <= step ? "border-blue text-ink" : "border-line text-slate"}`}>
                    {s}
                  </li>
                ))}
              </ol>
              <div key={step} data-step tabIndex={-1} className="panel-in flex grow flex-col gap-7 outline-none">
                {step === 0 && (
                  <fieldset>
                    <legend className="t-h3 mb-6">How would you like to join?</legend>
                    <div className="flex flex-col gap-2">
                      {plans.map((p) => (
                        <label key={p.id} className="relative flex cursor-pointer items-center justify-between gap-4 rounded-item border border-line p-5 transition-colors duration-300 hover:border-ash has-checked:border-blue has-checked:bg-sky/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue">
                          <input type="radio" name="plan" value={p.id} checked={values.plan === p.id} onChange={() => set("plan")(p.id)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
                          <span>
                            <span className="t-label block">{p.name}</span>
                            <span className="t-small block text-slate">{p.pitch}</span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block font-semibold">{p.price}</span>
                            <span className="t-small block text-slate">{p.per}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                {step === 1 && (
                  <>
                    <h2 className="t-h3">Who will you run with?</h2>
                    <Choices label="Pace group" name="group" value={values.group} onChange={set("group")} error={errors.group} options={groups.map((g) => ({ value: g.slug, label: `${g.name}, ${g.pace}` }))} />
                    <Choices label={values.plan === "squad" ? "Your goal" : "Your goal, if you have one"} name="goal" value={values.goal} onChange={set("goal")} error={errors.goal} options={goals} />
                  </>
                )}
                {step === 2 && (
                  <>
                    <h2 className="t-h3">And who are you?</h2>
                    <TextField label="First name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="given-name" maxLength={30} />
                    <TextField label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" maxLength={80} />
                    <p className="t-small text-slate">Demo form. Your answers stay in this browser tab. We never ask for payment details here.</p>
                  </>
                )}
              </div>
              <div className="flex gap-3">
                {step > 0 && <QuietButton onClick={() => go(step - 1)}>Back</QuietButton>}
                <Button type="submit" className="grow justify-between">
                  {step < 2 ? "Next" : "Finish"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
