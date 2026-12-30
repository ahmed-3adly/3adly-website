/** RiseUp shows speakers in a diamond on stage screens. No portraits are free to use, so it holds initials. */
export function Diamond({ name }: { name: string }) {
  const words = name.replace(/[“”]/g, "").split(" ");
  return <i className="ru-diamond" aria-hidden="true"><span>{words[0][0]}{words.length > 1 && words[words.length - 1][0]}</span></i>;
}
