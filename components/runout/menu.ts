import { AudioLines, Banknote, Clapperboard, Disc3, FolderOpen, Globe, History, House, ListChecks, MicVocal, Music2, PackageOpen, Radar, Send, ShieldCheck, Store, TextCursorInput, UserRound, UsersRound, type LucideIcon } from "lucide-react";

import type { TableId } from "./tables";

export type ViewId = "home" | "releases" | "tracks" | "videos" | "artists" | "deliveries" | "importer" | "fields" | "lists" | "permissions" | "audit" | "monitoring" | "revenue" | TableId;

interface MenuItem {
  id: ViewId;
  name: string;
  icon: LucideIcon;
}

export const MENU: { group: string; items: MenuItem[] }[] = [
  { group: "Today", items: [{ id: "home", name: "Home", icon: House }] },
  { group: "Catalog", items: [{ id: "releases", name: "Releases", icon: Disc3 }, { id: "tracks", name: "Tracks", icon: Music2 }, { id: "videos", name: "Videos", icon: Clapperboard }, { id: "artists", name: "Artists", icon: MicVocal }, { id: "contributors", name: "Contributors", icon: UsersRound }, { id: "importer", name: "Importer", icon: PackageOpen }, { id: "drive", name: "Drive", icon: FolderOpen }] },
  { group: "Stores", items: [{ id: "deliveries", name: "Deliveries", icon: Send }, { id: "stores", name: "Stores", icon: Store }, { id: "territories", name: "Territories", icon: Globe }, { id: "formats", name: "Track formats", icon: AudioLines }] },
  { group: "After release", items: [{ id: "revenue", name: "Revenue", icon: Banknote }, { id: "monitoring", name: "Monitoring", icon: Radar }] },
  { group: "Settings", items: [{ id: "fields", name: "Custom fields", icon: TextCursorInput }, { id: "lists", name: "Lists", icon: ListChecks }, { id: "audit", name: "Audit log", icon: History }, { id: "permissions", name: "Permissions", icon: ShieldCheck }, { id: "users", name: "Users", icon: UserRound }] },
];
