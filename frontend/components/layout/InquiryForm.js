'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Mail, Phone, Building2, User, Send } from 'lucide-react';
import { Button, Field } from '@/components/ui';
import { api } from '@/lib/api';
import { useApp } from '@/context/Providers';

export function InquiryForm() {
  const { toast } = useApp();
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  });

  const onSubmit = async (data) => {
    setBusy(true);
    try {
      await api('/inquiries', {
        method: 'POST',
        body: {
          ...data,
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          company: data.company.trim(),
          message: data.message.trim(),
        },
      });
      toast('Inquiry sent. Our sales team will contact you soon.');
      setSubmitted(true);
      reset();
    } catch (err) {
      toast(
        err?.message || 'Failed to send inquiry. Please try again.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-10 text-center sm:py-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A] ring-8 ring-[#16A34A]/5">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#10243A]">
          Inquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          Thank you for reaching out to Sharma Auto Industries. Our team will
          review your requirements and get back to you shortly.
        </p>
        <div className="mt-7">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setSubmitted(false)}
            className="border-slate-300 text-[#10243A] hover:bg-slate-50"
          >
            Send another inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 sm:grid-cols-2 sm:gap-6"
      noValidate
    >
      <Field label="Full Name *" error={errors.name?.message}>
        <div className="relative">
          <User
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            autoComplete="name"
            placeholder="e.g., Rajesh Kumar"
            aria-invalid={!!errors.name}
            className="input w-full rounded-xl border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#10243A] transition focus:border-[#245B82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#245B82]/15"
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 2, message: 'Enter at least 2 characters' },
            })}
          />
        </div>
      </Field>

      <Field label="Work Email *" error={errors.email?.message}>
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email}
            className="input w-full rounded-xl border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#10243A] transition focus:border-[#245B82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#245B82]/15"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
        </div>
      </Field>

      <Field label="Phone Number" error={errors.phone?.message}>
        <div className="relative">
          <Phone
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            className="input w-full rounded-xl border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#10243A] transition focus:border-[#245B82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#245B82]/15"
            {...register('phone', {
              pattern: {
                value: /^[+\d\s()-]{7,20}$/,
                message: 'Enter a valid phone number',
              },
            })}
          />
        </div>
      </Field>

      <Field label="Company Name" error={errors.company?.message}>
        <div className="relative">
          <Building2
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            autoComplete="organization"
            placeholder="e.g., Apex Auto Distributors"
            className="input w-full rounded-xl border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#10243A] transition focus:border-[#245B82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#245B82]/15"
            {...register('company')}
          />
        </div>
      </Field>

      <div className="sm:col-span-2">
        <Field label="Message *" error={errors.message?.message}>
          <textarea
            rows={4}
            placeholder="Tell us the part SKU, quantity, or custom wire-harness requirements..."
            aria-invalid={!!errors.message}
            className="input w-full resize-y rounded-xl border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-[#10243A] transition focus:border-[#245B82] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#245B82]/15"
            {...register('message', {
              required: 'Please enter your message',
              minLength: {
                value: 10,
                message: 'Please provide at least 10 characters',
              },
            })}
          />
        </Field>
      </div>

      <div className="flex flex-col-reverse items-stretch justify-between gap-4 border-t border-slate-100 pt-5 sm:col-span-2 sm:flex-row sm:items-center">
        <p className="text-center text-xs text-slate-500 sm:text-left">
          Fields marked with <span className="font-semibold text-[#F28C28]">*</span> are required.
        </p>
        <Button
          type="submit"
          size="lg"
          loading={busy}
          disabled={busy}
          className="group w-full bg-[#F28C28] px-8 text-white shadow-lg shadow-[#F28C28]/25 transition hover:bg-[#dc7a1b] sm:w-auto"
        >
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          Send Inquiry
        </Button>
      </div>
    </form>
  );
}