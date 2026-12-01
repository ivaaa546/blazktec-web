'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import emailjs from '@emailjs/browser';
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ctaPrimary, ctaSecondary } from '@/components/ui/cta';
import { whatsappUrl } from '@/lib/contact';
import { SERVICE_OPTIONS } from '@/lib/services';

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
// Sin credenciales de EmailJS el formulario envía solo por WhatsApp.
const emailEnabled = Boolean(serviceId && templateId && publicKey);

const formSchema = z.object({
  fullName: z.string().trim().min(2, 'Escribe tu nombre'),
  company: z.string().trim().optional(),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{8,}$/, 'Escribe un teléfono de al menos 8 dígitos'),
  email: z.union([z.literal(''), z.email('Revisa el correo')]),
  serviceNeeded: z.string().min(1, 'Selecciona una opción'),
  projectDescription: z.string().trim().min(10, 'Cuéntanos un poco más (mínimo 10 caracteres)'),
  website: z.string().optional(), // trampa para bots
});

type FormData = z.infer<typeof formSchema>;

const fieldClass = 'h-12 rounded-xl border-field bg-background text-base aria-[invalid=true]:border-red-400';

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}

function buildMessage(data: FormData) {
  const service = SERVICE_OPTIONS.find((option) => option.value === data.serviceNeeded)?.label;
  return [
    `Empresa: ${data.company || 'N/A'}`,
    `Teléfono: ${data.phone}`,
    `Correo: ${data.email || 'N/A'}`,
    `Necesito: ${service}`,
    '',
    data.projectDescription,
  ].join('\n');
}

export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: '', company: '', phone: '', email: '', serviceNeeded: '', projectDescription: '', website: '' },
  });

  // Los botones de cada servicio preseleccionan la opción correspondiente.
  useEffect(() => {
    const preselect = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>('[data-service]');
      if (!link?.dataset.service) return;
      setStatus('idle');
      setValue('serviceNeeded', link.dataset.service);
    };
    document.addEventListener('click', preselect);
    return () => document.removeEventListener('click', preselect);
  }, [setValue]);

  const sendByWhatsApp = (data: FormData) => {
    const url = whatsappUrl(`Hola Solutecgy, soy ${data.fullName}.\n\n${buildMessage(data)}`);
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.assign(url);
  };

  const sendByEmail = async (data: FormData) => {
    if (data.website) return;
    setStatus('idle');
    try {
      await emailjs.send(
        serviceId!,
        templateId!,
        {
          name: data.fullName,
          time: new Date().toLocaleString('es-GT'),
          message: buildMessage(data),
          from_name: data.fullName,
          from_email: data.email,
          project_description: data.projectDescription,
        },
        publicKey!
      );
      reset();
      setStatus('success');
    } catch (err) {
      console.error('Error sending email:', err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="self-start rounded-3xl border border-accent/30 bg-background px-6 py-12 text-center">
        <CheckCircle2 className="mx-auto mb-6 h-14 w-14 text-accent" aria-hidden />
        <h3 className="mb-3 text-2xl font-bold">¡Solicitud enviada!</h3>
        <p className="mb-8 text-muted">Gracias por escribirnos. Revisaremos tu caso y te contactaremos.</p>
        <button type="button" onClick={() => setStatus('idle')} className={`${ctaSecondary} px-6 py-3`}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const describe = (id: string, error?: { message?: string }) => ({
    id,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(emailEnabled ? sendByEmail : sendByWhatsApp)}
      className="space-y-5 self-start rounded-3xl border border-border bg-background p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Nombre *" error={errors.fullName?.message}>
          <Input {...describe('fullName', errors.fullName)} autoComplete="name" className={fieldClass} {...register('fullName')} />
        </Field>
        <Field id="company" label="Empresa (opcional)">
          <Input id="company" autoComplete="organization" className={fieldClass} {...register('company')} />
        </Field>
        <Field id="phone" label="Teléfono / WhatsApp *" error={errors.phone?.message}>
          <Input {...describe('phone', errors.phone)} type="tel" autoComplete="tel" className={fieldClass} {...register('phone')} />
        </Field>
        <Field id="email" label="Correo (opcional)" error={errors.email?.message}>
          <Input {...describe('email', errors.email)} type="email" autoComplete="email" className={fieldClass} {...register('email')} />
        </Field>
      </div>

      <Field id="serviceNeeded" label="¿Qué necesitas? *" error={errors.serviceNeeded?.message}>
        <select {...describe('serviceNeeded', errors.serviceNeeded)} className={`${fieldClass} w-full border px-3`} {...register('serviceNeeded')}>
          <option value="">Selecciona una opción</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </Field>

      <Field id="projectDescription" label="¿Qué quieres mejorar? *" error={errors.projectDescription?.message}>
        <Textarea
          {...describe('projectDescription', errors.projectDescription)}
          placeholder="Ej.: registramos los pedidos a mano y se nos pierden."
          className="min-h-28 rounded-xl border-field bg-background text-base aria-[invalid=true]:border-red-400"
          {...register('projectDescription')}
        />
      </Field>

      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register('website')} />

      {status === 'error' && (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          No pudimos enviar tu solicitud. Usa el botón de WhatsApp para enviarla.
        </p>
      )}

      <div className="flex flex-col gap-3">
        {emailEnabled && (
          <button type="submit" disabled={isSubmitting} className={`${ctaPrimary} w-full py-4`}>
            {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-5 w-5" aria-hidden />}
            {isSubmitting ? 'Enviando…' : 'Solicitar cotización gratuita'}
          </button>
        )}
        <button
          type={emailEnabled ? 'button' : 'submit'}
          onClick={emailEnabled ? handleSubmit(sendByWhatsApp) : undefined}
          disabled={isSubmitting}
          className={`${emailEnabled ? ctaSecondary : ctaPrimary} w-full py-4`}
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
          {emailEnabled ? 'Enviar por WhatsApp' : 'Cotizar por WhatsApp'}
        </button>
      </div>

      <p className="text-center text-xs text-muted">
        Usamos estos datos para analizar tu caso y responderte. La cotización es gratuita y sin compromiso.
      </p>
    </form>
  );
}
