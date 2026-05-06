import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

export default function SearchTypeSelector({
  searchType,
  handleSetSearchType,
}) {
  return (
    <FormControl
      className="search-type-selector"
      sx={{ m: 1, minWidth: 120 }}
      size="small"
    >
      <InputLabel id="search-type">Location Search Type</InputLabel>
      <Select
        labelId="search-type"
        id="search-type"
        value={searchType}
        label="Search Type"
        onChange={handleSetSearchType}
        sx={{ color: "var(--text-secondary)" }}
      >
        <MenuItem className="selector-menu-item" value={"city"}>
          City
        </MenuItem>
        <MenuItem className="selector-menu-item" value={"zip code"}>
          Zip Code
        </MenuItem>
      </Select>
      <FormHelperText>
        Select how you'd like to search for a location
      </FormHelperText>
    </FormControl>
  );
}
