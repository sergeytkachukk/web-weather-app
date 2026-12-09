import { MapPin } from "lucide-react";
import { cn } from "../../shared/lib/cn";
import type { Place } from "../weather/api/types";
import { toFavorite, useFavorites } from "./useFavorites";

interface FavoritesBarProps {
  current: Place | null;
  onSelect: (place: Place) => void;
}

export const FavoritesBar = ({ current, onSelect }: FavoritesBarProps) => {
  const { favorites } = useFavorites();
  if (favorites.length === 0) return null;

  const currentId = current ? toFavorite(current).id : null;

  return (
    <nav aria-label="Saved cities" className="flex flex-wrap gap-2">
      {favorites.map((place) => (
        <button
          key={place.id}
          type="button"
          onClick={() => onSelect(place)}
          aria-current={place.id === currentId}
          className={cn(
            "flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3.5 text-sm backdrop-blur transition-colors hover:bg-surface-muted",
            place.id === currentId &&
              "border-accent bg-accent text-accent-fg hover:bg-accent/90"
          )}
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden />
          {place.name}
        </button>
      ))}
    </nav>
  );
};
