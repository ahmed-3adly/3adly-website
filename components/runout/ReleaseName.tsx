import type { Release } from "./catalog";
import { Cover } from "./Cover";

interface ReleaseNameProps {
  release: Release;
  /** Leave empty when the name opens another page. */
  isOpen?: boolean;
  onOpen?: () => void;
}

export function ReleaseName({ release, isOpen, onOpen }: ReleaseNameProps) {
  const name = <><strong>{release.title}</strong><small>{release.artist}</small></>;
  return (
    <span className="ro-name">
      <Cover picture={release.cover} />
      {onOpen ? <button type="button" aria-expanded={isOpen} onClick={onOpen}>{name}</button> : <span>{name}</span>}
    </span>
  );
}
