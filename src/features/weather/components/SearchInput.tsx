import SearchIcon from "@mui/icons-material/Search";
import { Autocomplete, InputAdornment, TextField } from "@mui/material";
import { FC, useState } from "react";
import { usePlaceSearch } from "../hooks/useWeather";
import { useDebouncedValue } from "../../../shared/hooks/useDebouncedValue";
import type { Place } from "../api/types";

export const formatPlace = ({ name, region, country }: Place) =>
  [name, region, country].filter(Boolean).join(", ");

interface SearchInputProps {
  onSelect: (place: Place) => void;
}

export const SearchInput: FC<SearchInputProps> = ({ onSelect }) => {
  const [inputValue, setInputValue] = useState("");
  const debounced = useDebouncedValue(inputValue.trim());
  const { data: options = [], isFetching } = usePlaceSearch(debounced);

  return (
    <Autocomplete<Place>
      sx={{ width: 360, maxWidth: "100%" }}
      options={options}
      loading={isFetching}
      // Filtering is done by the geocoding API, not on the client.
      filterOptions={(x) => x}
      getOptionLabel={formatPlace}
      isOptionEqualToValue={(a, b) => a.id === b.id}
      getOptionKey={(option) => option.id}
      value={null}
      inputValue={inputValue}
      onInputChange={(_, next, reason) => {
        if (reason !== "reset") setInputValue(next);
      }}
      onChange={(_, place) => {
        if (!place) return;
        setInputValue(formatPlace(place));
        onSelect(place);
      }}
      noOptionsText={
        debounced.length < 2 ? "Type a city name" : "No cities found"
      }
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search city…"
          inputProps={{ ...params.inputProps, "aria-label": "Search city" }}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{
            backgroundColor: "#fff",
            "& .MuiOutlinedInput-root": { borderRadius: 4 },
          }}
        />
      )}
    />
  );
};
