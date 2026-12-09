import SearchIcon from "@mui/icons-material/Search";
import { IconButton, InputBase, styled } from "@mui/material";
import { FC, FormEvent, useState } from "react";

const SearchWrapper = styled("form")(({ theme }) => ({
  display: "flex",
  backgroundColor: "#fff",
  borderRadius: theme.spacing(2),
  border: "1px solid grey",
  padding: theme.spacing(1, 5),
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

interface SearchInputProps {
  onSearch: (city: string) => void;
}

export const SearchInput: FC<SearchInputProps> = ({ onSearch }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const city = value.trim();
    if (city) onSearch(city);
  };

  return (
    <SearchWrapper role="search" onSubmit={handleSubmit}>
      <StyledInputBase
        placeholder="Search city…"
        inputProps={{ "aria-label": "Search city" }}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <IconButton type="submit" aria-label="Search">
        <SearchIcon />
      </IconButton>
    </SearchWrapper>
  );
};
