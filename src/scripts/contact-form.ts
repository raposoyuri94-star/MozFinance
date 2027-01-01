import { contact } from '../data/site';

const fieldNames = ['nome', 'email', 'telefone', 'mensagem'] as const;
type FieldName = (typeof fieldNames)[number];
type Enquiry = Record<FieldName, string>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mozambican numbers have 9 digits (mobile) or 8 (landline); "+" allows any international number. */
export function isValidPhone(value: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  if (value.startsWith('+') && !digits.startsWith('258')) return digits.length >= 8 && digits.length <= 15;
  const local = digits.replace(/^(00)?258/, '');
  return local.length === 8 || local.length === 9;
}

const validators: Record<FieldName, (value: string) => string | null> = {
  nome: (value) => (value.length >= 2 ? null : 'Escreva o seu nome completo.'),
  email: (value) =>
    emailPattern.test(value) ? null : 'Escreva um e-mail válido, por exemplo nome@exemplo.co.mz.',
  telefone: (value) =>
    isValidPhone(value) ? null : 'Escreva um número de telefone válido, por exemplo 84 123 4567.',
  mensagem: (value) => (value ? null : 'Diga-nos, em poucas palavras, de que precisa.'),
};

export function composeMessage({ nome, email, telefone, mensagem }: Enquiry): string {
  return `${mensagem}\n\nNome: ${nome}\nTelefone: ${telefone}\nE-mail: ${email}`;
}

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const submit = form?.querySelector<HTMLButtonElement>('[type="submit"]');
  if (!form || !submit) return;

  const endpoint = form.dataset['endpoint'] ?? '';
  const submitLabel = submit.textContent?.trim() ?? '';
  const panels = [...form.querySelectorAll<HTMLElement>('[data-status]')];
  const copyButton = form.querySelector<HTMLButtonElement>('[data-copy]');
  const copyLabel = copyButton?.textContent?.trim() ?? '';
  let lastMessage = '';

  form.noValidate = true;

  const field = (name: FieldName): HTMLInputElement | HTMLTextAreaElement => {
    const control = form.elements.namedItem(name);
    if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) return control;
    throw new Error(`Campo em falta no formulário: ${name}`);
  };

  const validate = (name: FieldName): boolean => {
    const control = field(name);
    const problem = validators[name](control.value.trim());
    const output = document.getElementById(`${control.id}-erro`);
    if (output) output.textContent = problem ?? '';
    if (problem) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    return problem === null;
  };

  const showStatus = (status: 'draft' | 'sent' | 'failed' | null): void => {
    for (const panel of panels) panel.hidden = panel.dataset['status'] !== status;
  };

  for (const name of fieldNames) {
    const control = field(name);
    // Judge a field once it is left with content; then give feedback as it is corrected.
    control.addEventListener('blur', () => {
      if (control.value.trim()) validate(name);
    });
    control.addEventListener('input', () => {
      if (control.hasAttribute('aria-invalid')) validate(name);
    });
  }

  const send = async (enquiry: Enquiry): Promise<void> => {
    submit.disabled = true;
    submit.textContent = 'A enviar…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(enquiry),
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      showStatus('sent');
    } catch {
      showStatus('failed');
    } finally {
      submit.disabled = false;
      submit.textContent = submitLabel;
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showStatus(null);

    const invalid = fieldNames.filter((name) => !validate(name));
    if (invalid[0]) {
      field(invalid[0]).focus();
      return;
    }

    const enquiry: Enquiry = {
      nome: field('nome').value.trim(),
      email: field('email').value.trim(),
      telefone: field('telefone').value.trim(),
      mensagem: field('mensagem').value.trim(),
    };
    lastMessage = composeMessage(enquiry);

    if (endpoint) {
      void send(enquiry);
      return;
    }

    const body = encodeURIComponent(lastMessage);
    const sms = form.querySelector<HTMLAnchorElement>('[data-sms]');
    if (copyButton) copyButton.textContent = copyLabel;
    if (sms) sms.href = `sms:${contact.phone.e164}?&body=${body}`;
    showStatus('draft');
    const subject = encodeURIComponent(`Pedido de crédito: ${enquiry.nome}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  });

  copyButton?.addEventListener('click', () => {
    navigator.clipboard.writeText(lastMessage).then(
      () => (copyButton.textContent = 'Mensagem copiada'),
      () => (copyButton.textContent = 'Não foi possível copiar'),
    );
  });
}
