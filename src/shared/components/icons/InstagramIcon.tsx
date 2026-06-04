import { siInstagram } from 'simple-icons';

type Props = {
  className?: string;
};

export function InstagramIcon({ className }: Props) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-label="Instagram"
      dangerouslySetInnerHTML={{ __html: siInstagram.svg }}
    />
  );
}
