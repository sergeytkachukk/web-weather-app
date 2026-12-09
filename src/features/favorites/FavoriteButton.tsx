import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../shared/lib/cn";
import type { Place } from "../weather/api/types";
import { useFavorites } from "./useFavorites";

const classes =
  "flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-fg";

export const FavoriteButton = ({ place }: { place: Place }) => {
  const { isSignedIn, isFavorite, toggle } = useFavorites();

  if (!isSignedIn) {
    return (
      <Link
        to="/login"
        className={classes}
        aria-label="Log in to save this city"
        title="Log in to save this city"
      >
        <Star className="h-5 w-5" aria-hidden />
      </Link>
    );
  }

  const active = isFavorite(place);
  const label = active ? "Remove from saved cities" : "Save this city";

  return (
    <button
      type="button"
      onClick={() => toggle(place)}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(classes, active && "text-amber-500 hover:text-amber-500")}
    >
      <Star className={cn("h-5 w-5", active && "fill-current")} aria-hidden />
    </button>
  );
};
