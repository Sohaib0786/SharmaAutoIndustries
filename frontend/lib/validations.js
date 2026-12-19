import { z } from 'zod';

export const loginSchema = z.object({ email: z.string().email('Enter a valid email'), password: z.string().min(1, 'Password is required') });

export const rfqSchema = z.object({
  project_name: z.string().min(2, 'Required'), company_name: z.string().min(2, 'Required'), contact_person: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'), phone: z.string().min(8, 'Invalid phone'), expected_delivery: z.string().optional(),
  harness_type: z.string().min(1, 'Required'), cable_length_mm: z.coerce.number().positive('Must be > 0'),
  wire_gauge: z.string().min(1, 'Required'), wire_colors: z.string().optional(), number_of_wires: z.coerce.number().int().min(1).max(500),
  connector_type: z.string().optional(), number_of_pins: z.coerce.number().int().min(0).optional(), terminal_spec: z.string().optional(),
  sleeve_type: z.string().optional(), insulation_material: z.string().optional(), voltage: z.string().optional(), instructions: z.string().optional(),
  target_quantity: z.coerce.number().int().min(1, 'Must be at least 1'), annual_requirement: z.coerce.number().int().min(0).optional(),
  moq_expectation: z.coerce.number().int().min(0).optional(), target_budget: z.string().optional(), delivery_schedule: z.string().optional(),
});

export const checkoutSchema = z.object({
  billing_name: z.string().min(2, 'Required'),
  gstin: z.string().regex(/^$|^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/, 'Invalid GSTIN format').optional(),
  shipping_address: z.string().min(10, 'Enter the full shipping address'), billing_address: z.string().optional(),
  po_number: z.string().optional(), delivery_instructions: z.string().optional(), payment_terms: z.string().optional(), notes: z.string().optional(),
});
