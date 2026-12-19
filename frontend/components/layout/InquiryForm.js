'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Send } from 'lucide-react';
import { Button, Card, Field } from '@/components/ui';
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
      toast(err?.message || 'Failed to send inquiry. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  if (submitted) {
    return (
      <Card className="border-slate-200 p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#10243A]">
          Inquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you for reaching out to Sharma Auto Industries. Our team will
          review your requirements and get back to you shortly.
        </p>
        <div className="mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            Send another inquiry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden border-slate-200 p-0 shadow-sm">
      <div className="border-b border-slate-200 bg-[#F5F7FA] px-6 py-4 sm:px-8">
        <h3 className="text-lg font-bold text-[#10243A]">Send an Inquiry</h3>
        <p className="mt-0.5 text-sm text-slate-600">
          Questions about wholesale orders, specifications, or custom harnesses?
          Drop us a message.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
        noValidate
      >
        <Field label="Full Name *" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder="e.g., Rajesh Kumar"
            aria-invalid={!!errors.name}
            className="input w-full"
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 2, message: 'Enter at least 2 characters' },
            })}
          />
        </Field>

        <Field label="Work Email *" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email}
            className="input w-full"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
        </Field>

        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            className="input w-full"
            {...register('phone', {
              pattern: {
                value: /^[+\d\s()-]{7,20}$/,
                message: 'Enter a valid phone number',
              },
            })}
          />
        </Field>

        <Field label="Company Name" error={errors.company?.message}>
          <input
            type="text"
            autoComplete="organization"
            placeholder="e.g., Apex Auto Distributors"
            className="input w-full"
            {...register('company')}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Message *" error={errors.message?.message}>
            <textarea
              rows={4}
              placeholder="Tell us the part SKU, quantity, or custom wire-harness requirements..."
              aria-invalid={!!errors.message}
              className="input w-full resize-y"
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

        <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Fields marked with * are required.
          </p>
          <Button
            type="submit"
            loading={busy}
            disabled={busy}
            className="w-full bg-[#F28C28] text-white hover:bg-[#dc7a1b] sm:w-auto"
          >
            <Send className="h-4 w-4" />
            Send Inquiry
          </Button>
        </div>
      </form>
    </Card>
  );
}