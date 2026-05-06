import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Input,
} from "@mui/material";

const countryDropdownOptions = [
  { flag: "🇦🇫", name: "Afghanistan", code: "AFG" },
  { flag: "🇦🇱", name: "Albania", code: "ALB" },
  { flag: "🇩🇿", name: "Algeria", code: "DZA" },
  { flag: "🇦🇩", name: "Andorra", code: "AND" },
  { flag: "🇦🇴", name: "Angola", code: "AGO" },
  { flag: "🇦🇬", name: "Antigua and Barbuda", code: "ATG" },
  { flag: "🇦🇷", name: "Argentina", code: "ARG" },
  { flag: "🇦🇲", name: "Armenia", code: "ARM" },
  { flag: "🇦🇺", name: "Australia", code: "AUS" },
  { flag: "🇦🇹", name: "Austria", code: "AUT" },
  { flag: "🇦🇿", name: "Azerbaijan", code: "AZE" },
  { flag: "🇧🇸", name: "Bahamas", code: "BHS" },
  { flag: "🇧🇭", name: "Bahrain", code: "BHR" },
  { flag: "🇧🇩", name: "Bangladesh", code: "BGD" },
  { flag: "🇧🇧", name: "Barbados", code: "BRB" },
  { flag: "🇧🇾", name: "Belarus", code: "BLR" },
  { flag: "🇧🇪", name: "Belgium", code: "BEL" },
  { flag: "🇧🇿", name: "Belize", code: "BLZ" },
  { flag: "🇧🇯", name: "Benin", code: "BEN" },
  { flag: "🇧🇹", name: "Bhutan", code: "BTN" },
  { flag: "🇧🇴", name: "Bolivia", code: "BOL" },
  { flag: "🇧🇦", name: "Bosnia and Herzegovina", code: "BIH" },
  { flag: "🇧🇼", name: "Botswana", code: "BWA" },
  { flag: "🇧🇷", name: "Brazil", code: "BRA" },
  { flag: "🇧🇳", name: "Brunei", code: "BRN" },
  { flag: "🇧🇬", name: "Bulgaria", code: "BGR" },
  { flag: "🇧🇫", name: "Burkina Faso", code: "BFA" },
  { flag: "🇧🇮", name: "Burundi", code: "BDI" },
  { flag: "🇨🇻", name: "Cabo Verde", code: "CPV" },
  { flag: "🇰🇭", name: "Cambodia", code: "KHM" },
  { flag: "🇨🇲", name: "Cameroon", code: "CMR" },
  { flag: "🇨🇦", name: "Canada", code: "CAN" },
  { flag: "🇨🇫", name: "Central African Republic", code: "CAF" },
  { flag: "🇹🇩", name: "Chad", code: "TCD" },
  { flag: "🇨🇱", name: "Chile", code: "CHL" },
  { flag: "🇨🇳", name: "China", code: "CHN" },
  { flag: "🇨🇴", name: "Colombia", code: "COL" },
  { flag: "🇰🇲", name: "Comoros", code: "COM" },
  { flag: "🇨🇩", name: "Congo, Democratic Republic of the", code: "COD" },
  { flag: "🇨🇬", name: "Congo, Republic of the", code: "COG" },
  { flag: "🇨🇷", name: "Costa Rica", code: "CRI" },
  { flag: "🇭🇷", name: "Croatia", code: "HRV" },
  { flag: "🇨🇺", name: "Cuba", code: "CUB" },
  { flag: "🇨🇾", name: "Cyprus", code: "CYP" },
  { flag: "🇨🇿", name: "Czechia", code: "CZE" },
  { flag: "🇩🇰", name: "Denmark", code: "DNK" },
  { flag: "🇩🇯", name: "Djibouti", code: "DJI" },
  { flag: "🇩🇲", name: "Dominica", code: "DMA" },
  { flag: "🇩🇴", name: "Dominican Republic", code: "DOM" },
  { flag: "🇪🇨", name: "Ecuador", code: "ECU" },
  { flag: "🇪🇬", name: "Egypt", code: "EGY" },
  { flag: "🇸🇻", name: "El Salvador", code: "SLV" },
  { flag: "🇬🇶", name: "Equatorial Guinea", code: "GNQ" },
  { flag: "🇪🇷", name: "Eritrea", code: "ERI" },
  { flag: "🇪🇪", name: "Estonia", code: "EST" },
  { flag: "🇸🇿", name: "Eswatini", code: "SWZ" },
  { flag: "🇪🇹", name: "Ethiopia", code: "ETH" },
  { flag: "🇫🇯", name: "Fiji", code: "FJI" },
  { flag: "🇫🇮", name: "Finland", code: "FIN" },
  { flag: "🇫🇷", name: "France", code: "FRA" },
  { flag: "🇬🇦", name: "Gabon", code: "GAB" },
  { flag: "🇬🇲", name: "Gambia", code: "GMB" },
  { flag: "🇬🇪", name: "Georgia", code: "GEO" },
  { flag: "🇩🇪", name: "Germany", code: "DEU" },
  { flag: "🇬🇭", name: "Ghana", code: "GHA" },
  { flag: "🇬🇷", name: "Greece", code: "GRC" },
  { flag: "🇬🇩", name: "Grenada", code: "GRD" },
  { flag: "🇬🇹", name: "Guatemala", code: "GTM" },
  { flag: "🇬🇳", name: "Guinea", code: "GIN" },
  { flag: "🇬🇼", name: "Guinea-Bissau", code: "GNB" },
  { flag: "🇬🇾", name: "Guyana", code: "GUY" },
  { flag: "🇭🇹", name: "Haiti", code: "HTI" },
  { flag: "🇭🇳", name: "Honduras", code: "HND" },
  { flag: "🇭🇺", name: "Hungary", code: "HUN" },
  { flag: "🇮🇸", name: "Iceland", code: "ISL" },
  { flag: "🇮🇳", name: "India", code: "IND" },
  { flag: "🇮🇩", name: "Indonesia", code: "IDN" },
  { flag: "🇮🇷", name: "Iran", code: "IRN" },
  { flag: "🇮🇶", name: "Iraq", code: "IRQ" },
  { flag: "🇮🇪", name: "Ireland", code: "IRL" },
  { flag: "🇮🇱", name: "Israel", code: "ISR" },
  { flag: "🇮🇹", name: "Italy", code: "ITA" },
  { flag: "🇯🇲", name: "Jamaica", code: "JAM" },
  { flag: "🇯🇵", name: "Japan", code: "JPN" },
  { flag: "🇯🇴", name: "Jordan", code: "JOR" },
  { flag: "🇰🇿", name: "Kazakhstan", code: "KAZ" },
  { flag: "🇰🇪", name: "Kenya", code: "KEN" },
  { flag: "🇰🇮", name: "Kiribati", code: "KIR" },
  { flag: "🇰🇵", name: "Korea, North", code: "PRK" },
  { flag: "🇰🇷", name: "Korea, South", code: "KOR" },
  { flag: "🇰🇼", name: "Kuwait", code: "KWT" },
  { flag: "🇰🇬", name: "Kyrgyzstan", code: "KGZ" },
  { flag: "🇱🇦", name: "Laos", code: "LAO" },
  { flag: "🇱🇻", name: "Latvia", code: "LVA" },
  { flag: "🇱🇧", name: "Lebanon", code: "LBN" },
  { flag: "🇱🇸", name: "Lesotho", code: "LSO" },
  { flag: "🇱🇷", name: "Liberia", code: "LBR" },
  { flag: "🇱🇾", name: "Libya", code: "LBY" },
  { flag: "🇱🇮", name: "Liechtenstein", code: "LIE" },
  { flag: "🇱🇹", name: "Lithuania", code: "LTU" },
  { flag: "🇱🇺", name: "Luxembourg", code: "LUX" },
  { flag: "🇲🇬", name: "Madagascar", code: "MDG" },
  { flag: "🇲🇼", name: "Malawi", code: "MWI" },
  { flag: "🇲🇾", name: "Malaysia", code: "MYS" },
  { flag: "🇲🇻", name: "Maldives", code: "MDV" },
  { flag: "🇲🇱", name: "Mali", code: "MLI" },
  { flag: "🇲🇹", name: "Malta", code: "MLT" },
  { flag: "🇲🇭", name: "Marshall Islands", code: "MHL" },
  { flag: "🇲🇷", name: "Mauritania", code: "MRT" },
  { flag: "🇲🇺", name: "Mauritius", code: "MUS" },
  { flag: "🇲🇽", name: "Mexico", code: "MEX" },
  { flag: "🇫🇲", name: "Micronesia", code: "FSM" },
  { flag: "🇲🇩", name: "Moldova", code: "MDA" },
  { flag: "🇲🇨", name: "Monaco", code: "MCO" },
  { flag: "🇲🇳", name: "Mongolia", code: "MNG" },
  { flag: "🇲🇪", name: "Montenegro", code: "MNE" },
  { flag: "🇲🇦", name: "Morocco", code: "MAR" },
  { flag: "🇲🇿", name: "Mozambique", code: "MOZ" },
  { flag: "🇲🇲", name: "Myanmar", code: "MMR" },
  { flag: "🇳🇦", name: "Namibia", code: "NAM" },
  { flag: "🇳🇷", name: "Nauru", code: "NRU" },
  { flag: "🇳🇵", name: "Nepal", code: "NPL" },
  { flag: "🇳🇱", name: "Netherlands", code: "NLD" },
  { flag: "🇳🇿", name: "New Zealand", code: "NZL" },
  { flag: "🇳🇮", name: "Nicaragua", code: "NIC" },
  { flag: "🇳🇪", name: "Niger", code: "NER" },
  { flag: "🇳🇬", name: "Nigeria", code: "NGA" },
  { flag: "🇲🇰", name: "North Macedonia", code: "MKD" },
  { flag: "🇳🇴", name: "Norway", code: "NOR" },
  { flag: "🇴🇲", name: "Oman", code: "OMN" },
  { flag: "🇵🇰", name: "Pakistan", code: "PAK" },
  { flag: "🇵🇼", name: "Palau", code: "PLW" },
  { flag: "🇵🇸", name: "Palestine", code: "PSE" },
  { flag: "🇵🇦", name: "Panama", code: "PAN" },
  { flag: "🇵🇬", name: "Papua New Guinea", code: "PNG" },
  { flag: "🇵🇾", name: "Paraguay", code: "PRY" },
  { flag: "🇵🇪", name: "Peru", code: "PER" },
  { flag: "🇵🇭", name: "Philippines", code: "PHL" },
  { flag: "🇵🇱", name: "Poland", code: "POL" },
  { flag: "🇵🇹", name: "Portugal", code: "PRT" },
  { flag: "🇶🇦", name: "Qatar", code: "QAT" },
  { flag: "🇷🇴", name: "Romania", code: "ROU" },
  { flag: "🇷🇺", name: "Russia", code: "RUS" },
  { flag: "🇷🇼", name: "Rwanda", code: "RWA" },
  { flag: "🇰🇳", name: "Saint Kitts and Nevis", code: "KNA" },
  { flag: "🇱🇨", name: "Saint Lucia", code: "LCA" },
  { flag: "🇻🇨", name: "Saint Vincent and the Grenadines", code: "VCT" },
  { flag: "🇼🇸", name: "Samoa", code: "WSM" },
  { flag: "🇸🇲", name: "San Marino", code: "SMR" },
  { flag: "🇸🇹", name: "Sao Tome and Principe", code: "STP" },
  { flag: "🇸🇦", name: "Saudi Arabia", code: "SAU" },
  { flag: "🇸🇳", name: "Senegal", code: "SEN" },
  { flag: "🇷🇸", name: "Serbia", code: "SRB" },
  { flag: "🇸🇨", name: "Seychelles", code: "SYC" },
  { flag: "🇸🇱", name: "Sierra Leone", code: "SLE" },
  { flag: "🇸🇬", name: "Singapore", code: "SGP" },
  { flag: "🇸🇰", name: "Slovakia", code: "SVK" },
  { flag: "🇸🇮", name: "Slovenia", code: "SVN" },
  { flag: "🇸🇧", name: "Solomon Islands", code: "SLB" },
  { flag: "🇸🇴", name: "Somalia", code: "SOM" },
  { flag: "🇿🇦", name: "South Africa", code: "ZAF" },
  { flag: "🇸🇸", name: "South Sudan", code: "SSD" },
  { flag: "🇪🇸", name: "Spain", code: "ESP" },
  { flag: "🇱🇰", name: "Sri Lanka", code: "LKA" },
  { flag: "🇸🇩", name: "Sudan", code: "SDN" },
  { flag: "🇸🇷", name: "Suriname", code: "SUR" },
  { flag: "🇸🇪", name: "Sweden", code: "SWE" },
  { flag: "🇨🇭", name: "Switzerland", code: "CHE" },
  { flag: "🇸🇾", name: "Syria", code: "SYR" },
  { flag: "🇹🇼", name: "Taiwan", code: "TWN" },
  { flag: "🇹🇯", name: "Tajikistan", code: "TJK" },
  { flag: "🇹🇿", name: "Tanzania", code: "TZA" },
  { flag: "🇹🇭", name: "Thailand", code: "THA" },
  { flag: "🇹🇱", name: "Timor-Leste", code: "TLS" },
  { flag: "🇹🇬", name: "Togo", code: "TGO" },
  { flag: "🇹🇴", name: "Tonga", code: "TON" },
  { flag: "🇹🇹", name: "Trinidad and Tobago", code: "TTO" },
  { flag: "🇹🇳", name: "Tunisia", code: "TUN" },
  { flag: "🇹🇷", name: "Turkey", code: "TUR" },
  { flag: "🇹🇲", name: "Turkmenistan", code: "TKM" },
  { flag: "🇹🇻", name: "Tuvalu", code: "TUV" },
  { flag: "🇺🇬", name: "Uganda", code: "UGA" },
  { flag: "🇺🇦", name: "Ukraine", code: "UKR" },
  { flag: "🇦🇪", name: "United Arab Emirates", code: "ARE" },
  { flag: "🇬🇧", name: "United Kingdom", code: "GBR" },
  { flag: "🇺🇸", name: "United States of America", code: "USA" },
  { flag: "🇺🇾", name: "Uruguay", code: "URY" },
  { flag: "🇺🇿", name: "Uzbekistan", code: "UZB" },
  { flag: "🇻🇺", name: "Vanuatu", code: "VUT" },
  { flag: "🇻🇦", name: "Vatican City", code: "VAT" },
  { flag: "🇻🇪", name: "Venezuela", code: "VEN" },
  { flag: "🇻🇳", name: "Vietnam", code: "VNM" },
  { flag: "🇾🇪", name: "Yemen", code: "YEM" },
  { flag: "🇿🇲", name: "Zambia", code: "ZMB" },
  { flag: "🇿🇼", name: "Zimbabwe", code: "ZWE" },
];

const stateDropdownOptions = [
  { name: "Alabama", code: "AL" },
  { name: "Alaska", code: "AK" },
  { name: "Arizona", code: "AZ" },
  { name: "Arkansas", code: "AR" },
  { name: "California", code: "CA" },
  { name: "Colorado", code: "CO" },
  { name: "Connecticut", code: "CT" },
  { name: "Delaware", code: "DE" },
  { name: "Florida", code: "FL" },
  { name: "Georgia", code: "GA" },
  { name: "Hawaii", code: "HI" },
  { name: "Idaho", code: "ID" },
  { name: "Illinois", code: "IL" },
  { name: "Indiana", code: "IN" },
  { name: "Iowa", code: "IA" },
  { name: "Kansas", code: "KS" },
  { name: "Kentucky", code: "KY" },
  { name: "Louisiana", code: "LA" },
  { name: "Maine", code: "ME" },
  { name: "Maryland", code: "MD" },
  { name: "Massachusetts", code: "MA" },
  { name: "Michigan", code: "MI" },
  { name: "Minnesota", code: "MN" },
  { name: "Mississippi", code: "MS" },
  { name: "Missouri", code: "MO" },
  { name: "Montana", code: "MT" },
  { name: "Nebraska", code: "NE" },
  { name: "Nevada", code: "NV" },
  { name: "New Hampshire", code: "NH" },
  { name: "New Jersey", code: "NJ" },
  { name: "New Mexico", code: "NM" },
  { name: "New York", code: "NY" },
  { name: "North Carolina", code: "NC" },
  { name: "North Dakota", code: "ND" },
  { name: "Ohio", code: "OH" },
  { name: "Oklahoma", code: "OK" },
  { name: "Oregon", code: "OR" },
  { name: "Pennsylvania", code: "PA" },
  { name: "Rhode Island", code: "RI" },
  { name: "South Carolina", code: "SC" },
  { name: "South Dakota", code: "SD" },
  { name: "Tennessee", code: "TN" },
  { name: "Texas", code: "TX" },
  { name: "Utah", code: "UT" },
  { name: "Vermont", code: "VT" },
  { name: "Virginia", code: "VA" },
  { name: "Washington", code: "WA" },
  { name: "West Virginia", code: "WV" },
  { name: "Wisconsin", code: "WI" },
  { name: "Wyoming", code: "WY" },
];

export default function LocationSelector({
  searchType,
  country,
  handleSetCountry,
  usState,
  handleSetUsState,
}) {
  return (
    <div>
      <Input
        type="text"
        inputMode={searchType === "zip code" ? "numeric" : ""}
        placeholder={`Enter ${searchType} here`}
      ></Input>

      {country === "USA" && searchType === "city" && (
        <FormControl
          className="state-selector"
          sx={{ m: 1, minWidth: 120 }}
          size="small"
        >
          <InputLabel id="state-select">State</InputLabel>
          <Select
            labelId="state-select"
            id="state-select"
            value={usState}
            label="State Select"
            onChange={handleSetUsState}
            sx={{ color: "var(--text-secondary)" }}
          >
            {stateDropdownOptions.map((s) => {
              return <MenuItem value={s.code}>{s.name}</MenuItem>;
            })}
          </Select>
          <FormHelperText>Select state</FormHelperText>
        </FormControl>
      )}

      <FormControl
        className="country-selector"
        sx={{ m: 1, minWidth: 120 }}
        size="small"
      >
        <InputLabel id="country-select">Country</InputLabel>
        <Select
          labelId="country-select"
          id="country-select"
          value={country}
          label="Search Type"
          onChange={handleSetCountry}
          sx={{ color: "var(--text-secondary)" }}
        >
          {countryDropdownOptions.map((c) => {
            return <MenuItem value={c.code}>{`${c.name} ${c.flag}`}</MenuItem>;
          })}
        </Select>
        <FormHelperText>Select country</FormHelperText>
      </FormControl>
    </div>
  );
}
