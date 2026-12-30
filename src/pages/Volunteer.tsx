import { useRef, useState, type FormEvent } from "react";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { Photo } from "../components/Photo";
import { Button, ConceptNote } from "../components/ui";
import { roles } from "../data/club";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const blank = { role: "", name: "", email: "", note: "" };

export function VolunteerPage() {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Errors<typeof blank>>({});
  const [done, setDone] = useState(false);
  const chosen = roles.find((r) => r.id === values.role);

  const set = (key: keyof typeof blank) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const pick = (id: string) => {
    setDone(false);
    set("role")(id);
    document.getElementById("raise-a-hand")?.scrollIntoView({ block: "start" });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = clean<typeof blank>({ role: need(values.role, "Please choose a job."), name: checkName(values.name), email: checkEmail(values.email) });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setDone(true);
  };

  return (
    <>
      <PageHead label="Volunteer" title="The run needs people who stand still." lead="A club that costs nothing runs on hands. Two hours a month is plenty. You will be paid in chai at a generous rate." />
      <section className="pb-18 lg:pb-30">
        <ul data-stagger className="wrap grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {roles.map((r) => (
            <li key={r.id} className="flex flex-col gap-3 rounded-card bg-white p-7">
              <p className="t-small font-medium text-slate">{r.time}</p>
              <h2 className="t-title">{r.title}</h2>
              <p>{r.text}</p>
              <p className="text-slate">{r.fit}.</p>
              <button type="button" onClick={() => pick(r.id)} className="mt-auto inline-flex min-h-11 items-center self-start font-semibold text-blue underline-offset-4 hover:underline">
                Pick {r.title.toLowerCase()}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section id="raise-a-hand" className="section-y -scroll-mt-10 bg-white">
        <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[520px_1fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-panel max-lg:aspect-[4/3] max-lg:w-full">
            <Photo name="behind" alt="Three runners seen from behind at dusk" sizes="(width >= 1024px) 520px, 100vw" />
          </div>
          <div className="lg:py-4">
            {done ? (
              <FormResult
                title={`Asante, ${values.name.trim()}.`}
                resetLabel="Offer something else"
                onReset={() => {
                  setValues(blank);
                  setDone(false);
                }}
              >
                <p>You would make a fine {chosen?.title.toLowerCase()}. Captain Njoki would write to you before the weekend.</p>
              </FormResult>
            ) : (
              <form ref={form} onSubmit={submit} noValidate className="flex max-w-[620px] flex-col gap-6">
                <h2 className="t-h3">Raise a hand</h2>
                <SelectField label="Job" value={values.role} onChange={set("role")} error={errors.role} placeholder="Choose one" options={roles.map((r) => ({ value: r.id, label: r.title }))} />
                <div className="grid gap-6 sm:grid-cols-2">
                  <TextField label="First name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="given-name" maxLength={30} />
                  <TextField label="Email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" maxLength={80} />
                </div>
                <TextArea label="Anything we should know? (optional)" value={values.note} onChange={set("note")} placeholder="I am free on Saturdays, I own a hat" />
                <Button type="submit" className="self-start max-sm:w-full max-sm:justify-between">
                  Count me in
                </Button>
                <ConceptNote>Demo form of a concept club. Nothing is sent or stored.</ConceptNote>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
