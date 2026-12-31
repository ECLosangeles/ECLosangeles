import { stegaClean } from 'next-sanity';
import { getPage } from './pages';

export async function getContact() {
  const { organization, street, cityStateZip, phone, email } = await getPage('contactPage');
  const digits = stegaClean(phone).replace(/\D/g, '');
  return {
    organization,
    street,
    cityStateZip,
    phone,
    phoneHref: `tel:+${digits.length === 10 ? '1' : ''}${digits}`,
    email: stegaClean(email),
  };
}

export function insertContact(text: string, contact: Awaited<ReturnType<typeof getContact>>) {
  return text.replace(
    /\{(phone|email|street)\}/g,
    (_, field: 'phone' | 'email' | 'street') => contact[field],
  );
}
