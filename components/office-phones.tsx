import { phones } from "@/lib/contact";

export function OfficePhones() {
  return phones.map(({ display, number }) => (
    <a key={number} href={"tel:" + number}>
      {display}
    </a>
  ));
}
