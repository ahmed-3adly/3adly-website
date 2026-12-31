import type { ViewId } from "./menu";
import { ArtistsView } from "./views/ArtistsView";
import { AuditView } from "./views/AuditView";
import { ContributorsView } from "./views/ContributorsView";
import { DeliveriesView } from "./views/DeliveriesView";
import { FieldsView } from "./views/FieldsView";
import { HomeView } from "./views/HomeView";
import { ImporterView } from "./views/ImporterView";
import { ListsView } from "./views/ListsView";
import { MonitoringView } from "./views/MonitoringView";
import { PermissionsView } from "./views/PermissionsView";
import { PlainTableView } from "./views/PlainTableView";
import { ReleasesView } from "./views/ReleasesView";
import { RevenueView } from "./views/RevenueView";
import { TracksView } from "./views/TracksView";
import { VideosView } from "./views/VideosView";

interface ScreenProps {
  id: ViewId;
  /** The record to open first. */
  itemId?: string;
}

export function Screen({ id, itemId }: ScreenProps) {
  switch (id) {
    case "home": return <HomeView />;
    case "releases": return <ReleasesView itemId={itemId} />;
    case "tracks": return <TracksView itemId={itemId} />;
    case "videos": return <VideosView />;
    case "artists": return <ArtistsView itemId={itemId} />;
    case "contributors": return <ContributorsView />;
    case "deliveries": return <DeliveriesView itemId={itemId} />;
    case "importer": return <ImporterView />;
    case "fields": return <FieldsView />;
    case "lists": return <ListsView />;
    case "permissions": return <PermissionsView />;
    case "audit": return <AuditView />;
    case "monitoring": return <MonitoringView />;
    case "revenue": return <RevenueView />;
    default: return <PlainTableView id={id} />;
  }
}
