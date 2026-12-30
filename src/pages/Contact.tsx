import { useRef, useState, type FormEvent } from "react";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Button, ConceptNote } from "../components/ui";
import { channels, subjects } from "../data/club";
import { contact } from "../data/nav";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const blank = { name: "", email: "", subject: "", message: "" };

export function ContactPage() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Errors<typeof blank>>({});
  const [done, setDone] = useState(false);

  const set = (key: keyof typeof blank) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = clean<typeof blank>({
      name: checkName(values.name),
      email: checkEmail(values.email),
      subject: need(values.subject, "Please choose a subject."),
      message: values.message.trim().length < 10 ? "A few more words, please. At least ten letters." : undefined,
    });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setDone(true);
  };

  return (
    <>
      <PageHead label="Contact" title="Jambo. What would you like to know?" lead="Captains answer after their own run, so usually with chai in one hand." />
      <section className="pb-18 lg:pb-30">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[1fr_440px] lg:gap-16">
          <div className="rounded-panel bg-white p-6 sm:p-10">
            {done ? (
              <FormResult
                title={`Asante, ${values.name.trim()}.`}
                resetLabel="Write another"
                onReset={() => {
                  setValues(blank);
                  setDone(false);
                }}
              >
                <p>Your question about “{values.subject.toLowerCase()}” is complete and would now be on its way to a captain.</p>
              </FormResult>
            ) : (
              <form ref={form} onSubmit={submit} noValidate className="flex flex-col gap-6">
                <h2 className="t-h3">Write to a captain</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField label="First name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="given-name" maxLength={30} />
                  <TextField label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" maxLength={80} />
                </div>
                <SelectField label="What is it about?" value={values.subject} onChange={set("subject")} error={errors.subject} placeholder="Choose one" options={subjects.map((s) => ({ value: s, label: s }))} />
                <TextArea label="Your question" value={values.message} onChange={set("message")} error={errors.message} placeholder="I have not run since school. Which Saturday is best?" />
                <Button type="submit" className="self-start max-sm:w-full max-sm:justify-between">
                  Check my message
                </Button>
              </form>
            )}
          </div>
          <div className="flex flex-col gap-8 lg:py-4">
            <dl className="flex flex-col">
              {[
                ["Email", contact.email],
                ["Phone", contact.phone],
                ["Meeting point", contact.place],
                ["When", "Saturday, 05:50, outside the gate"],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-line py-5">
                  <dt className="t-small text-slate">{label}</dt>
                  <dd className="t-item mt-1">{value}</dd>
                </div>
              ))}
            </dl>
            <ConceptNote>Mbio is a concept. The email address and number are part of the design and do not belong to a club, so please do not write or call. This form sends nothing either.</ConceptNote>
          </div>
        </div>
      </section>
      <section id="follow" className="section-y -scroll-mt-10 bg-white">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] desk:grid-cols-[400px_1fr] lg:gap-14 desk:gap-24">
          <div className="flex flex-col gap-4">
            <h2 className="t-h3">Follow along</h2>
            <p className="text-slate">In real life the club would live in these four places. As a concept it has no accounts, so there is nothing to click here.</p>
          </div>
          <dl className="grid gap-5 sm:grid-cols-2">
            {channels.map((c) => (
              <div key={c.name} className="rounded-card bg-fog p-7">
                <dt className="t-item">{c.name}</dt>
                <dd className="mt-2 text-slate">{c.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
