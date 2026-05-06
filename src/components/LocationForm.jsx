import { Button, Input } from "@mui/material";
import SearchTypeSelector from "./SearchTypeSelector";
import LocationSelector from "./LocationSelector";

export default function LocationForm({
  searchType,
  handleSetSearchType,
  country,
  handleSetCountry,
  usState,
  handleSetUsState,
}) {
  return (
    <div className="location-form">
      <SearchTypeSelector
        searchType={searchType}
        handleSetSearchType={handleSetSearchType}
      />
      <h2>Enter a {searchType} to get the current weather</h2>
      <LocationSelector
        searchType={searchType}
        country={country}
        handleSetCountry={handleSetCountry}
        usState={usState}
        handleSetUsState={handleSetUsState}
      />
      <Button
        sx={{
          backgroundColor: "var(--main-tertiary)",
          color: "black",
        }}
      >
        Go!
      </Button>
    </div>
  );
}
