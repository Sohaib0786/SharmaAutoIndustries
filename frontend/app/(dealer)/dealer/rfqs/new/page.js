'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Paperclip } from 'lucide-react';
import { Button, Card, Field, PageHeader } from '@/components/ui';
import { api } from '@/lib/api';
import { rfqSchema } from '@/lib/validations';
import { useApp } from '@/context/Providers';
import { cn, label } from '@/lib/utils';

const STEPS = ['Project', 'Harness', 'Commercial', 'Attachments', 'Review'];
const FIELDS = [
  ['project_name', 'company_name', 'contact_person', 'email', 'phone', 'expected_delivery'],
  ['harness_type', 'cable_length_mm', 'wire_gauge', 'wire_colors', 'number_of_wires', 'connector_type', 'number_of_pins', 'terminal_spec', 'sleeve_type', 'insulation_material', 'voltage', 'instructions'],
  ['target_quantity', 'annual_requirement', 'moq_expectation', 'target_budget', 'delivery_schedule'], [], [],
];
const ALLOWED = ['pdf', 'jpg', 'jpeg', 'png', 'dwg', 'dxf', 'step', 'stp', 'zip'];

export default function RfqBuilder() {
  const { toast } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, trigger, getValues, formState: { errors } } = useForm({ resolver: zodResolver(rfqSchema), mode: 'onTouched' });
  const next = async () => { if (await trigger(FIELDS[step])) setStep((s) => s + 1); };
  const T = (n, l, props = {}) => <Field label={l} error={errors[n]?.message}><input className="input" {...register(n)} {...props} /></Field>;

  const addFiles = (list) => {
    const ok = [];
    for (const f of list) {
      const ext = f.name.split('.').pop().toLowerCase();
      if (!ALLOWED.includes(ext)) toast(`${f.name}: file type .${ext} not allowed`, 'error');
      else if (f.size > 10 * 1024 * 1024) toast(`${f.name}: larger than 10 MB`, 'error');
      else ok.push(f);
    }
    setFiles((p) => [...p, ...ok]);
  };

  const submit = async (d) => {
    setBusy(true);
    try {
      const { project_name, company_name, contact_person, email, phone, expected_delivery, target_quantity, annual_requirement, moq_expectation, target_budget, delivery_schedule, ...config } = d;
      const j = await api('/rfqs', { method: 'POST', body: { project_name, company_name, contact_person, email, phone, expected_delivery: expected_delivery || null,
        configuration: config, commercial: { target_quantity, annual_requirement, moq_expectation, target_budget, delivery_schedule } } });
      for (const f of files) { const form = new FormData(); form.append('file', f); await api(`/rfqs/${j.data.id}/attachments`, { method: 'POST', form }); }
      toast(`RFQ ${j.data.rfq_no} submitted`); router.push('/dealer/rfqs');
    } catch (e) { toast(e.message, 'error'); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHeader title="Custom Wire Harness RFQ" subtitle="Describe your harness – our technical team will review and send a quotation." />
      <ol className="mb-6 flex flex-wrap gap-2" aria-label="Progress">{STEPS.map((s, i) => (
        <li key={s} className={cn('flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold', i === step ? 'bg-accent text-white' : i < step ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-500')}>
          {i < step ? <Check className="h-3 w-3" /> : i + 1}. {s}</li>))}</ol>
      <Card className="max-w-3xl p-6"><form onSubmit={handleSubmit(submit)} noValidate>
        <div className={cn('grid gap-4 sm:grid-cols-2', step !== 0 && 'hidden')}>
          {T('project_name', 'Project name')}{T('company_name', 'Company name')}{T('contact_person', 'Contact person')}{T('email', 'Email', { type: 'email' })}{T('phone', 'Phone')}{T('expected_delivery', 'Expected delivery date', { type: 'date' })}</div>
        <div className={cn('grid gap-4 sm:grid-cols-2', step !== 1 && 'hidden')}>
          <Field label="Harness type" error={errors.harness_type?.message}><select className="input" {...register('harness_type')}><option value="">Select…</option><option>Lighting harness</option><option>Horn / siren harness</option><option>Engine harness</option><option>Dashboard harness</option><option>Custom / other</option></select></Field>
          {T('cable_length_mm', 'Cable length (mm)', { type: 'number' })}
          <Field label="Wire gauge" error={errors.wire_gauge?.message}><select className="input" {...register('wire_gauge')}><option value="">Select…</option><option>0.5 sq mm</option><option>0.75 sq mm</option><option>1.0 sq mm</option><option>1.5 sq mm</option><option>2.5 sq mm</option></select></Field>
          {T('wire_colors', 'Wire colours (comma separated)')}{T('number_of_wires', 'Number of wires', { type: 'number' })}{T('connector_type', 'Connector type')}{T('number_of_pins', 'Number of pins', { type: 'number' })}
          {T('terminal_spec', 'Terminal specification')}{T('sleeve_type', 'Sleeve type')}{T('insulation_material', 'Insulation material')}{T('voltage', 'Voltage requirement')}
          <div className="sm:col-span-2"><Field label="Custom technical instructions"><textarea rows={3} className="input" {...register('instructions')} /></Field></div></div>
        <div className={cn('grid gap-4 sm:grid-cols-2', step !== 2 && 'hidden')}>
          {T('target_quantity', 'Target quantity', { type: 'number' })}{T('annual_requirement', 'Estimated annual requirement', { type: 'number' })}{T('moq_expectation', 'MOQ expectation', { type: 'number' })}
          {T('target_budget', 'Target budget (optional)')}<div className="sm:col-span-2">{T('delivery_schedule', 'Required delivery schedule')}</div></div>
        <div className={cn(step !== 3 && 'hidden')}>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-8 text-center hover:border-accent"><Paperclip />
            <span className="text-sm font-semibold">Upload wiring diagrams, PDF drawings, reference images or CAD files</span><span className="text-xs text-muted">pdf, jpg, png, dwg, dxf, step, zip · max 10 MB each</span>
            <input type="file" multiple className="sr-only" onChange={(e) => { addFiles([...e.target.files]); e.target.value = ''; }} /></label>
          <ul className="mt-3 space-y-1 text-sm">{files.map((f, i) => <li key={i} className="flex justify-between rounded bg-slate-50 px-3 py-1.5">{f.name}<button type="button" className="text-danger" onClick={() => setFiles(files.filter((_, j) => j !== i))}>Remove</button></li>)}</ul></div>
        {step === 4 && <div className="space-y-2 text-sm"><h3 className="font-bold">Review your request</h3>
          <dl className="grid gap-x-6 sm:grid-cols-2">{Object.entries(getValues()).filter(([, v]) => v !== '' && v != null).map(([k, v]) => <div key={k} className="flex justify-between border-b py-1"><dt className="text-muted">{label(k)}</dt><dd className="max-w-[60%] text-right font-semibold">{String(v)}</dd></div>)}</dl>
          <p className="text-muted">{files.length} attachment(s)</p></div>}
        <div className="mt-6 flex justify-between">
          <Button type="button" variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
          {step < 4 ? <Button type="button" onClick={next}>Continue</Button> : <Button type="submit" loading={busy}>Submit RFQ</Button>}
        </div>
      </form></Card>
    </>
  );
}
