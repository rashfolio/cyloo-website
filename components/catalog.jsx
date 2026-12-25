import Link from "next/link";
import {
  Users,
  Layers,
  ReceiptText,
  Building2,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";
const icons = {
  crm: Users,
  erp: Layers,
  "e-invoicing": ReceiptText,
  property: Building2,
  pos: ShoppingBag,
};
export function ProductCard({ p }) {
  const Icon = icons[p.slug];
  return (
    <Link className="product" href={"/products/" + p.slug}>
      <Icon size={30} strokeWidth={1.6} />
      <h3>{p.name}</h3>
      <ArrowUpRight size={18} />
    </Link>
  );
}
export function Preview({ p }) {
  const Icon = icons[p.slug];
  return (
    <figure className="preview">
      <figcaption>
        <Icon /> {p.name}
      </figcaption>
      <small>Workflow overview</small>
      {p.features.map((f, i) => (
        <a key={f} href={"#feature-" + i}>
          <small>0{i + 1}</small>
          {f}
          <ArrowUpRight size={16} />
        </a>
      ))}
    </figure>
  );
}
