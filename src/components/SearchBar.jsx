import { Button, Input } from "@mui/material";

export default function SearchBar() {
  return (
    <div className="search-bar">
      <h2>Enter a location to get the current weather</h2>
      <Input style={{ marginRight: "0.5rem", width: "20rem" }} />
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
