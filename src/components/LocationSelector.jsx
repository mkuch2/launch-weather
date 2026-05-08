import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Input,
} from "@mui/material";

const countryDropdownOptions = [
  { flag: "🇦🇫", name: "Afghanistan", code: "AF" },
  { flag: "🇦🇱", name: "Albania", code: "AL" },
  { flag: "🇩🇿", name: "Algeria", code: "DZ" },
  { flag: "🇦🇩", name: "Andorra", code: "AD" },
  { flag: "🇦🇴", name: "Angola", code: "AO" },
  { flag: "🇦🇬", name: "Antigua and Barbuda", code: "AG" },
  { flag: "🇦🇷", name: "Argentina", code: "AR" },
  { flag: "🇦🇲", name: "Armenia", code: "AM" },
  { flag: "🇦🇺", name: "Australia", code: "AU" },
  { flag: "🇦🇹", name: "Austria", code: "AT" },
  { flag: "🇦🇿", name: "Azerbaijan", code: "AZ" },
  { flag: "🇧🇸", name: "Bahamas", code: "BS" },
  { flag: "🇧🇭", name: "Bahrain", code: "BH" },
  { flag: "🇧🇩", name: "Bangladesh", code: "BD" },
  { flag: "🇧🇧", name: "Barbados", code: "BB" },
  { flag: "🇧🇾", name: "Belarus", code: "BY" },
  { flag: "🇧🇪", name: "Belgium", code: "BE" },
  { flag: "🇧🇿", name: "Belize", code: "BZ" },
  { flag: "🇧🇯", name: "Benin", code: "BJ" },
  { flag: "🇧🇹", name: "Bhutan", code: "BT" },
  { flag: "🇧🇴", name: "Bolivia", code: "BO" },
  { flag: "🇧🇦", name: "Bosnia and Herzegovina", code: "BA" },
  { flag: "🇧🇼", name: "Botswana", code: "BW" },
  { flag: "🇧🇷", name: "Brazil", code: "BR" },
  { flag: "🇧🇳", name: "Brunei", code: "BN" },
  { flag: "🇧🇬", name: "Bulgaria", code: "BG" },
  { flag: "🇧🇫", name: "Burkina Faso", code: "BF" },
  { flag: "🇧🇮", name: "Burundi", code: "BI" },
  { flag: "🇨🇻", name: "Cabo Verde", code: "CV" },
  { flag: "🇰🇭", name: "Cambodia", code: "KH" },
  { flag: "🇨🇲", name: "Cameroon", code: "CM" },
  { flag: "🇨🇦", name: "Canada", code: "CA" },
  { flag: "🇨🇫", name: "Central African Republic", code: "CF" },
  { flag: "🇹🇩", name: "Chad", code: "TD" },
  { flag: "🇨🇱", name: "Chile", code: "CL" },
  { flag: "🇨🇳", name: "China", code: "CN" },
  { flag: "🇨🇴", name: "Colombia", code: "CO" },
  { flag: "🇰🇲", name: "Comoros", code: "KM" },
  { flag: "🇨🇩", name: "Congo, Democratic Republic of the", code: "CD" },
  { flag: "🇨🇬", name: "Congo, Republic of the", code: "CG" },
  { flag: "🇨🇷", name: "Costa Rica", code: "CR" },
  { flag: "🇭🇷", name: "Croatia", code: "HR" },
  { flag: "🇨🇺", name: "Cuba", code: "CU" },
  { flag: "🇨🇾", name: "Cyprus", code: "CY" },
  { flag: "🇨🇿", name: "Czechia", code: "CZ" },
  { flag: "🇩🇰", name: "Denmark", code: "DK" },
  { flag: "🇩🇯", name: "Djibouti", code: "DJ" },
  { flag: "🇩🇲", name: "Dominica", code: "DM" },
  { flag: "🇩🇴", name: "Dominican Republic", code: "DO" },
  { flag: "🇪🇨", name: "Ecuador", code: "EC" },
  { flag: "🇪🇬", name: "Egypt", code: "EG" },
  { flag: "🇸🇻", name: "El Salvador", code: "SV" },
  { flag: "🇬🇶", name: "Equatorial Guinea", code: "GQ" },
  { flag: "🇪🇷", name: "Eritrea", code: "ER" },
  { flag: "🇪🇪", name: "Estonia", code: "EE" },
  { flag: "🇸🇿", name: "Eswatini", code: "SZ" },
  { flag: "🇪🇹", name: "Ethiopia", code: "ET" },
  { flag: "🇫🇯", name: "Fiji", code: "FJ" },
  { flag: "🇫🇮", name: "Finland", code: "FI" },
  { flag: "🇫🇷", name: "France", code: "FR" },
  { flag: "🇬🇦", name: "Gabon", code: "GA" },
  { flag: "🇬🇲", name: "Gambia", code: "GM" },
  { flag: "🇬🇪", name: "Georgia", code: "GE" },
  { flag: "🇩🇪", name: "Germany", code: "DE" },
  { flag: "🇬🇭", name: "Ghana", code: "GH" },
  { flag: "🇬🇷", name: "Greece", code: "GR" },
  { flag: "🇬🇩", name: "Grenada", code: "GD" },
  { flag: "🇬🇹", name: "Guatemala", code: "GT" },
  { flag: "🇬🇳", name: "Guinea", code: "GN" },
  { flag: "🇬🇼", name: "Guinea-Bissau", code: "GW" },
  { flag: "🇬🇾", name: "Guyana", code: "GY" },
  { flag: "🇭🇹", name: "Haiti", code: "HT" },
  { flag: "🇭🇳", name: "Honduras", code: "HN" },
  { flag: "🇭🇺", name: "Hungary", code: "HU" },
  { flag: "🇮🇸", name: "Iceland", code: "IS" },
  { flag: "🇮🇳", name: "India", code: "IN" },
  { flag: "🇮🇩", name: "Indonesia", code: "ID" },
  { flag: "🇮🇷", name: "Iran", code: "IR" },
  { flag: "🇮🇶", name: "Iraq", code: "IQ" },
  { flag: "🇮🇪", name: "Ireland", code: "IE" },
  { flag: "🇮🇱", name: "Israel", code: "IL" },
  { flag: "🇮🇹", name: "Italy", code: "IT" },
  { flag: "🇯🇲", name: "Jamaica", code: "JM" },
  { flag: "🇯🇵", name: "Japan", code: "JP" },
  { flag: "🇯🇴", name: "Jordan", code: "JO" },
  { flag: "🇰🇿", name: "Kazakhstan", code: "KZ" },
  { flag: "🇰🇪", name: "Kenya", code: "KE" },
  { flag: "🇰🇮", name: "Kiribati", code: "KI" },
  { flag: "🇰🇵", name: "Korea, North", code: "KP" },
  { flag: "🇰🇷", name: "Korea, South", code: "KR" },
  { flag: "🇰🇼", name: "Kuwait", code: "KW" },
  { flag: "🇰🇬", name: "Kyrgyzstan", code: "KG" },
  { flag: "🇱🇦", name: "Laos", code: "LA" },
  { flag: "🇱🇻", name: "Latvia", code: "LV" },
  { flag: "🇱🇧", name: "Lebanon", code: "LB" },
  { flag: "🇱🇸", name: "Lesotho", code: "LS" },
  { flag: "🇱🇷", name: "Liberia", code: "LR" },
  { flag: "🇱🇾", name: "Libya", code: "LY" },
  { flag: "🇱🇮", name: "Liechtenstein", code: "LI" },
  { flag: "🇱🇹", name: "Lithuania", code: "LT" },
  { flag: "🇱🇺", name: "Luxembourg", code: "LU" },
  { flag: "🇲🇬", name: "Madagascar", code: "MG" },
  { flag: "🇲🇼", name: "Malawi", code: "MW" },
  { flag: "🇲🇾", name: "Malaysia", code: "MY" },
  { flag: "🇲🇻", name: "Maldives", code: "MV" },
  { flag: "🇲🇱", name: "Mali", code: "ML" },
  { flag: "🇲🇹", name: "Malta", code: "MT" },
  { flag: "🇲🇭", name: "Marshall Islands", code: "MH" },
  { flag: "🇲🇷", name: "Mauritania", code: "MR" },
  { flag: "🇲🇺", name: "Mauritius", code: "MU" },
  { flag: "🇲🇽", name: "Mexico", code: "MX" },
  { flag: "🇫🇲", name: "Micronesia", code: "FM" },
  { flag: "🇲🇩", name: "Moldova", code: "MD" },
  { flag: "🇲🇨", name: "Monaco", code: "MC" },
  { flag: "🇲🇳", name: "Mongolia", code: "MN" },
  { flag: "🇲🇪", name: "Montenegro", code: "ME" },
  { flag: "🇲🇦", name: "Morocco", code: "MA" },
  { flag: "🇲🇿", name: "Mozambique", code: "MZ" },
  { flag: "🇲🇲", name: "Myanmar", code: "MM" },
  { flag: "🇳🇦", name: "Namibia", code: "NA" },
  { flag: "🇳🇷", name: "Nauru", code: "NR" },
  { flag: "🇳🇵", name: "Nepal", code: "NP" },
  { flag: "🇳🇱", name: "Netherlands", code: "NL" },
  { flag: "🇳🇿", name: "New Zealand", code: "NZ" },
  { flag: "🇳🇮", name: "Nicaragua", code: "NI" },
  { flag: "🇳🇪", name: "Niger", code: "NE" },
  { flag: "🇳🇬", name: "Nigeria", code: "NG" },
  { flag: "🇲🇰", name: "North Macedonia", code: "MK" },
  { flag: "🇳🇴", name: "Norway", code: "NO" },
  { flag: "🇴🇲", name: "Oman", code: "OM" },
  { flag: "🇵🇰", name: "Pakistan", code: "PK" },
  { flag: "🇵🇼", name: "Palau", code: "PW" },
  { flag: "🇵🇸", name: "Palestine", code: "PS" },
  { flag: "🇵🇦", name: "Panama", code: "PA" },
  { flag: "🇵🇬", name: "Papua New Guinea", code: "PG" },
  { flag: "🇵🇾", name: "Paraguay", code: "PY" },
  { flag: "🇵🇪", name: "Peru", code: "PE" },
  { flag: "🇵🇭", name: "Philippines", code: "PH" },
  { flag: "🇵🇱", name: "Poland", code: "PL" },
  { flag: "🇵🇹", name: "Portugal", code: "PT" },
  { flag: "🇶🇦", name: "Qatar", code: "QA" },
  { flag: "🇷🇴", name: "Romania", code: "RO" },
  { flag: "🇷🇺", name: "Russia", code: "RU" },
  { flag: "🇷🇼", name: "Rwanda", code: "RW" },
  { flag: "🇰🇳", name: "Saint Kitts and Nevis", code: "KN" },
  { flag: "🇱🇨", name: "Saint Lucia", code: "LC" },
  { flag: "🇻🇨", name: "Saint Vincent and the Grenadines", code: "VC" },
  { flag: "🇼🇸", name: "Samoa", code: "WS" },
  { flag: "🇸🇲", name: "San Marino", code: "SM" },
  { flag: "🇸🇹", name: "Sao Tome and Principe", code: "ST" },
  { flag: "🇸🇦", name: "Saudi Arabia", code: "SA" },
  { flag: "🇸🇳", name: "Senegal", code: "SN" },
  { flag: "🇷🇸", name: "Serbia", code: "RS" },
  { flag: "🇸🇨", name: "Seychelles", code: "SC" },
  { flag: "🇸🇱", name: "Sierra Leone", code: "SL" },
  { flag: "🇸🇬", name: "Singapore", code: "SG" },
  { flag: "🇸🇰", name: "Slovakia", code: "SK" },
  { flag: "🇸🇮", name: "Slovenia", code: "SI" },
  { flag: "🇸🇧", name: "Solomon Islands", code: "SB" },
  { flag: "🇸🇴", name: "Somalia", code: "SO" },
  { flag: "🇿🇦", name: "South Africa", code: "ZA" },
  { flag: "🇸🇸", name: "South Sudan", code: "SS" },
  { flag: "🇪🇸", name: "Spain", code: "ES" },
  { flag: "🇱🇰", name: "Sri Lanka", code: "LK" },
  { flag: "🇸🇩", name: "Sudan", code: "SD" },
  { flag: "🇸🇷", name: "Suriname", code: "SR" },
  { flag: "🇸🇪", name: "Sweden", code: "SE" },
  { flag: "🇨🇭", name: "Switzerland", code: "CH" },
  { flag: "🇸🇾", name: "Syria", code: "SY" },
  { flag: "🇹🇼", name: "Taiwan", code: "TW" },
  { flag: "🇹🇯", name: "Tajikistan", code: "TJ" },
  { flag: "🇹🇿", name: "Tanzania", code: "TZ" },
  { flag: "🇹🇭", name: "Thailand", code: "TH" },
  { flag: "🇹🇱", name: "Timor-Leste", code: "TL" },
  { flag: "🇹🇬", name: "Togo", code: "TG" },
  { flag: "🇹🇴", name: "Tonga", code: "TO" },
  { flag: "🇹🇹", name: "Trinidad and Tobago", code: "TT" },
  { flag: "🇹🇳", name: "Tunisia", code: "TN" },
  { flag: "🇹🇷", name: "Turkey", code: "TR" },
  { flag: "🇹🇲", name: "Turkmenistan", code: "TM" },
  { flag: "🇹🇻", name: "Tuvalu", code: "TV" },
  { flag: "🇺🇬", name: "Uganda", code: "UG" },
  { flag: "🇺🇦", name: "Ukraine", code: "UA" },
  { flag: "🇦🇪", name: "United Arab Emirates", code: "AE" },
  { flag: "🇬🇧", name: "United Kingdom", code: "GB" },
  { flag: "🇺🇸", name: "United States of America", code: "US" },
  { flag: "🇺🇾", name: "Uruguay", code: "UY" },
  { flag: "🇺🇿", name: "Uzbekistan", code: "UZ" },
  { flag: "🇻🇺", name: "Vanuatu", code: "VU" },
  { flag: "🇻🇦", name: "Vatican City", code: "VA" },
  { flag: "🇻🇪", name: "Venezuela", code: "VE" },
  { flag: "🇻🇳", name: "Vietnam", code: "VN" },
  { flag: "🇾🇪", name: "Yemen", code: "YE" },
  { flag: "🇿🇲", name: "Zambia", code: "ZM" },
  { flag: "🇿🇼", name: "Zimbabwe", code: "ZW" },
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
  searchQuery,
  handleSetSearchQuery,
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
        onChange={handleSetSearchQuery}
        value={searchQuery}
        required
      ></Input>

      {country === "US" && searchType === "city" && (
        <FormControl
          className="state-selector"
          sx={{ m: 1, minWidth: 120 }}
          size="small"
          required
        >
          <InputLabel id="state-select">State</InputLabel>
          <Select
            labelId="state-select"
            id="state-select"
            value={usState}
            label="State Select"
            onChange={handleSetUsState}
            sx={{ color: "var(--text-secondary)" }}
            required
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
          required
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
