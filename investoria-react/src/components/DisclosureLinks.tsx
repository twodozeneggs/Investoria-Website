import { FORM_ADV_2A_URL, FORM_CRS_URL } from '../disclosures';

const documents = [
  { label: 'Form CRS', href: FORM_CRS_URL },
  { label: 'Form ADV Part 2A', href: FORM_ADV_2A_URL },
];

export default function DisclosureLinks({ className }: { className: string }) {
  return (
    <>
      {documents.map((d) => (
        <a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" className={className}>
          {d.label}
        </a>
      ))}
    </>
  );
}
