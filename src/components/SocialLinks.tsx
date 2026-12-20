import { SOCIAL_LINKS } from "@/lib/navigation";
import { FacebookIcon, InstagramIcon, PinterestIcon, TiktokIcon } from "./SiteIcons";

const ICONS = {
  Instagram: InstagramIcon,
  Pinterest: PinterestIcon,
  TikTok: TiktokIcon,
  Facebook: FacebookIcon,
};

type Props = { className?: string; itemClassName?: string; iconClassName?: string };

/** Instagram / Pinterest / TikTok / Facebook icon list used in the top bar, footer and mobile drawer. */
export default function SocialLinks({ className, itemClassName, iconClassName }: Props) {
  return (
    <ul className={className}>
      {SOCIAL_LINKS.map(({ name, href }) => {
        const Icon = ICONS[name];
        return (
          <li key={name}>
            <a className={itemClassName} href={href} target="_blank" rel="noopener noreferrer" title={name}>
              <Icon className={iconClassName} />
              <span className="sr-only">{name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
