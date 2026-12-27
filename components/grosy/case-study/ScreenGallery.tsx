import { SCREEN_STORIES } from "./content";
import { PhoneStories } from "./PhoneStories";

export function ScreenGallery() {
  return <PhoneStories label="Key screens" layout="beside" stories={SCREEN_STORIES} />;
}
