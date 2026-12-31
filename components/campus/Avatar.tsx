import { getInitials } from "./people";

/** Letters, because the people in the sample are not real and must not wear a real face. */
export const Avatar = ({ name, isBig }: { name: string; isBig?: boolean }) => <span className="cp-avatar" data-big={isBig || undefined} aria-hidden="true">{getInitials(name)}</span>;
