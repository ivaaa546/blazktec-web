'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle2, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { ctaPrimary, ctaSecondary, whatsappUrl } from '@/lib/contact';

const services = ['Sitio web', 'Sistema web', 'Automatización / IA', 'No estoy seguro'];

const formSchema = z.object({
  fullName: z.string().trim().min(2, 'Escribe tu nombre'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]+$/, 'Usa solo números')
    .refine((value) => value.replace(/\D/g, '').length >= 8, 'Escribe al menos 8 dígitos'),
  email: z.union([z.literal(''), z.email('Revisa tu correo')]),
  serviceNeeded: z.string({ error: 'Elige una opción' }).min(1, 'Elige una opción'),
  projectDescription: z.string().trim().min(10, 'Cuéntanos un poco más (mínimo 10 caracteres)'),
  // Campo trampa: las personas no lo ven; los bots suelen llenarlo.
  website: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const fieldClass = 'h-12 rounded-xl border-border bg-background/50 focus:border-accent';

function formatMessage(data: FormData) {
  return [
    `Nombre: ${data.fullName}`,
    `Teléfono: ${data.phone}`,
    `Correo: ${data.email || 'N/A'}`,
    `Servicio: ${data.serviceNeeded}`,
    '',
    data.projectDescription,
  ].join('\n');
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-orange-400">
      {message}
    </p>
  );
}

export default function QuoteForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: '' },
  });

  const sendByEmail = async (data: FormData) => {
    setError('');
    if (data.website) {
      setIsSuccess(true);
      return;
    }

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Faltan las variables de entorno de EmailJS');
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.fullName,
          time: new Date().toLocaleString('es-GT'),
          message: formatMessage(data),
          from_name: data.fullName,
          from_email: data.email,
          phone: data.phone,
          service_needed: data.serviceNeeded,
          project_description: data.projectDescription,
        },
        publicKey
      );

      setIsSuccess(true);
      reset();
    } catch (err) {
      console.error('Error sending email:', err);
      setError(
        'No pudimos enviar tu solicitud. Usa el botón de WhatsApp: tus datos ya van incluidos.'
      );
    }
  };

  const sendByWhatsApp = (data: FormData) => {
    const url = whatsappUrl(`Hola Solutecgy, quiero una cotización.\n\n${formatMessage(data)}`);
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    else window.location.assign(url);
  };

  if (isSuccess) {
    return (
      <div role="status" className="rounded-3xl border border-accent/30 bg-surface px-6 py-12 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent/20">
          <CheckCircle2 className="h-10 w-10 text-accent" />
        </div>
        <h3 className="mb-3 text-3xl font-bold tracking-tight">¡Solicitud enviada!</h3>
        <p className="mb-8 text-lg text-muted">
          Gracias. Revisaremos tu caso y te contactaremos.
        </p>
        <button
          type="button"
          onClick={() => setIsSuccess(false)}
          className={`${ctaSecondary} px-6 py-3`}
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  const describe = (name: keyof FormData) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit(sendByEmail)}
      noValidate
      className="space-y-6 rounded-3xl border border-white/5 bg-surface/50 p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-semibold">Nombre</label>
          <Input id="fullName" autoComplete="name" className={fieldClass} {...describe('fullName')} {...register('fullName')} />
          <FieldError id="fullName-error" message={errors.fullName?.message} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-semibold">WhatsApp o teléfono</label>
          <Input id="phone" type="tel" autoComplete="tel" className={fieldClass} {...describe('phone')} {...register('phone')} />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold">
          Correo <span className="font-normal text-muted">(opcional)</span>
        </label>
        <Input id="email" type="email" autoComplete="email" className={fieldClass} {...describe('email')} {...register('email')} />
        <FieldError id="email-error" message={errors.email?.message} />
      </div>

      <fieldset {...describe('serviceNeeded')}>
        <legend className="mb-3 text-sm font-semibold">¿Qué necesitas?</legend>
        <div className="flex flex-wrap gap-3">
          {services.map((service) => (
            <label key={service} className="cursor-pointer">
              <input type="radio" value={service} className="peer sr-only" {...register('serviceNeeded')} />
              <span className="block rounded-full border border-white/15 px-4 py-2 text-sm transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:font-semibold peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                {service}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="serviceNeeded-error" message={errors.serviceNeeded?.message} />
      </fieldset>

      <div>
        <label htmlFor="projectDescription" className="mb-2 block text-sm font-semibold">
          ¿Qué quieres mejorar?
        </label>
        <Textarea
          id="projectDescription"
          placeholder="Ejemplo: anoto los pedidos a mano y a veces se me pierden."
          className="min-h-28 rounded-xl border-border bg-background/50 focus:border-accent"
          {...describe('projectDescription')}
          {...register('projectDescription')}
        />
        <FieldError id="projectDescription-error" message={errors.projectDescription?.message} />
      </div>

      <div className="hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-center text-sm text-red-400">{error}</p>
        </div>
      )}

      <div className="space-y-3">
        <button type="submit" disabled={isSubmitting} className={`${ctaPrimary} w-full py-4 text-lg`}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Enviando...
            </>
          ) : (
            'Pedir mi cotización'
          )}
        </button>
        <button
          type="button"
          onClick={handleSubmit(sendByWhatsApp)}
          disabled={isSubmitting}
          className={`${ctaSecondary} w-full py-4`}
        >
          <MessageCircle className="h-5 w-5" />
          Enviar por WhatsApp
        </button>
      </div>

      <p className="px-4 text-center text-xs text-muted">
        Usaremos tus datos solo para responder tu solicitud.
      </p>
    </form>
  );
}
