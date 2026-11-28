import { L10n } from './types';

export interface PrivacySection {
  readonly heading: L10n;
  readonly paragraphs: readonly L10n[];
  readonly list?: readonly L10n[];
}

/**
 * Privacy notice under Mexico's LFPDPPP. `{entity}`, `{address}` and `{email}` are filled from SITE.legal;
 * the data listed matches what the contact form actually collects.
 */
export const PRIVACY: readonly PrivacySection[] = [
  {
    heading: { es: 'Responsable', en: 'Data controller' },
    paragraphs: [
      {
        es: '{entity}, con domicilio en {address}, es responsable del tratamiento de los datos personales que recibe a través de este sitio web y de su formulario de contacto.',
        en: '{entity}, located at {address}, is responsible for the personal data it receives through this website and its contact form.',
      },
    ],
  },
  {
    heading: { es: 'Datos que recopilamos', en: 'Data we collect' },
    paragraphs: [
      {
        es: 'Nombre, correo electrónico, empresa, el área o servicio que te interesa, el plazo y la descripción del proyecto que envías en el formulario. También podemos recibir datos técnicos básicos del navegador necesarios para operar y proteger el sitio.',
        en: 'Your name, email, company, the practice or service you are interested in, your timeline and the project description you send through the form. We may also receive basic technical data from your browser that is needed to run and protect the site.',
      },
    ],
  },
  {
    heading: { es: 'Finalidades del tratamiento', en: 'Why we use it' },
    paragraphs: [],
    list: [
      { es: 'Responder tu solicitud y dar seguimiento a la conversación.', en: 'To answer your request and follow up on the conversation.' },
      { es: 'Evaluar si el servicio solicitado encaja con la forma en que trabajamos.', en: 'To assess whether the service you asked for fits how we work.' },
      { es: 'Preparar una propuesta o acordar el siguiente paso.', en: 'To prepare a proposal or agree on the next step.' },
      { es: 'Cumplir obligaciones legales y prevenir el uso indebido del sitio.', en: 'To meet legal obligations and prevent misuse of the site.' },
    ],
  },
  {
    heading: { es: 'Lo que no hacemos', en: 'What we do not do' },
    paragraphs: [
      { es: 'No vendemos tus datos ni los usamos para publicidad de terceros.', en: 'We do not sell your data or use it for third-party advertising.' },
    ],
  },
  {
    heading: { es: 'Base legal y consentimiento', en: 'Legal basis and consent' },
    paragraphs: [
      {
        es: 'El tratamiento se basa en el consentimiento que otorgas al enviar el formulario y en el interés legítimo de responder a tu solicitud. Puedes retirar tu consentimiento en cualquier momento escribiendo a {email}.',
        en: 'We process your data based on the consent you give when you send the form and on our legitimate interest in answering your request. You can withdraw your consent at any time by writing to {email}.',
      },
    ],
  },
  {
    heading: { es: 'Encargados y transferencias', en: 'Processors and transfers' },
    paragraphs: [
      {
        es: 'Usamos proveedores de infraestructura, como Google Firebase y Google Cloud, para alojar el sitio y guardar las solicitudes. No transferimos tus datos a terceros distintos de los encargados necesarios para operar el servicio, salvo obligación legal.',
        en: 'We use infrastructure providers such as Google Firebase and Google Cloud to host the site and store requests. We do not transfer your data to anyone other than the processors needed to run the service, unless required by law.',
      },
    ],
  },
  {
    heading: { es: 'Conservación', en: 'Retention' },
    paragraphs: [
      {
        es: 'Conservamos las solicitudes durante el tiempo necesario para atenderte y, después, durante el plazo que exija la ley o hasta que solicites su eliminación.',
        en: 'We keep requests for as long as we need to answer you, and afterwards for the period the law requires or until you ask us to delete them.',
      },
    ],
  },
  {
    heading: { es: 'Derechos ARCO', en: 'Your rights (ARCO)' },
    paragraphs: [
      {
        es: 'Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición escribiendo a {email}. Incluye tu nombre, un medio de contacto y la solicitud concreta. Responderemos en los plazos que marca la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.',
        en: 'You can exercise your rights of access, rectification, cancellation and objection by writing to {email}. Include your name, a way to contact you and your specific request. We will reply within the time limits set by Mexico’s Federal Law on the Protection of Personal Data Held by Private Parties.',
      },
    ],
  },
  {
    heading: { es: 'Cambios a este aviso', en: 'Changes to this notice' },
    paragraphs: [
      {
        es: 'Podemos actualizar este aviso para reflejar cambios en el servicio o en la normativa. Publicaremos la versión vigente en esta página con su fecha de actualización.',
        en: 'We may update this notice to reflect changes to the service or the law. The current version will always be on this page with its update date.',
      },
    ],
  },
];
