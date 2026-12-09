import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { Loader2, MapPin, Search } from "lucide-react";
import { FC, useState } from "react";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import { usePlaceSearch } from "../hooks/useWeather";
import type { Place } from "../api/types";

export const formatPlace = ({ name, region, country }: Place) =>
  [name, region, country].filter(Boolean).join(", ");

interface SearchInputProps {
  onSelect: (place: Place) => void;
}

export const SearchInput: FC<SearchInputProps> = ({ onSelect }) => {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query.trim());
  const { data: options = [], isFetching } = usePlaceSearch(debounced);

  const showEmpty =
    debounced.length >= 2 && !isFetching && options.length === 0;

  return (
    <Combobox<Place | null>
      value={null}
      onChange={(place) => {
        if (!place) return;
        setQuery(formatPlace(place));
        onSelect(place);
      }}
      onClose={() => undefined}
    >
      <div className="relative w-full">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-muted"
          aria-hidden
        />
        <ComboboxInput
          aria-label="Search city"
          placeholder="Search for a city…"
          autoComplete="off"
          displayValue={() => query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 w-full rounded-2xl border border-border bg-surface/90 pl-12 pr-11 text-base shadow-card backdrop-blur placeholder:text-muted/70 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-0"
        />
        {isFetching && (
          <Loader2
            className="absolute right-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 animate-spin text-muted"
            aria-hidden
          />
        )}

        {(options.length > 0 || showEmpty) && (
          <ComboboxOptions
            anchor="bottom"
            className="z-20 mt-2 w-[var(--input-width)] rounded-2xl border border-border bg-surface p-1.5 shadow-card empty:invisible"
          >
            {options.map((place) => (
              <ComboboxOption
                key={place.id}
                value={place}
                className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm data-[focus]:bg-surface-muted"
              >
                <MapPin className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                <span>
                  <span className="font-medium">{place.name}</span>
                  <span className="text-muted">
                    {[place.region, place.country].filter(Boolean).length > 0 &&
                      `, ${[place.region, place.country].filter(Boolean).join(", ")}`}
                  </span>
                </span>
              </ComboboxOption>
            ))}
            {showEmpty && (
              <p className="px-3 py-2.5 text-sm text-muted">No cities found</p>
            )}
          </ComboboxOptions>
        )}
      </div>
    </Combobox>
  );
};
