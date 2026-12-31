import Icon from "@/components/Icon";
import type { IconName } from "@/data/icons";
import { site } from "@/data/site";

const links: [IconName, string, string][] = [
  ["github", "GitHub", site.github],
  ["linkedin", "LinkedIn", site.linkedin],
  ["gmail", "Email", `mailto:${site.email}`],
  ["whatsapp", "WhatsApp", `https://wa.me/${site.whatsapp}`],
];

export default function Socials() {
  return (
    <ul className="socials">
      {links.map(([icon, label, href]) => (
        <li key={icon}><a href={href} aria-label={label} title={label}><Icon name={icon} /></a></li>
      ))}
    </ul>
  );
}
