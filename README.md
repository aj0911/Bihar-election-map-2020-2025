# Bihar Election Map Component

An interactive React component for visualizing Bihar Assembly Election results with a compare slider to view changes between 2020 and 2025 elections across all 243 constituencies.

## Features

- Interactive SVG map of Bihar with authentic constituency boundaries
- Compare slider to visualize election results between two years
- Hover tooltips showing detailed constituency information
- Party-wise color coding with legend
- Alliance comparison (NDA vs INDIA)
- Responsive design for all screen sizes
- Touch support for mobile devices

## Demo

![Bihar Election Map](https://c.ndtvimg.com/ss-2025-11/2020_ndtv_compare_bih_map-2025-11-17-11-15-13.png)

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd map-component

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
map-component/
├── public/
│   └── data/
│       └── bihar-constituencies.json    # GeoJSON map data
├── src/
│   ├── components/
│   │   ├── BiharMap/
│   │   │   ├── MapLayer.jsx            # SVG path rendering component
│   │   │   ├── MapLayer.css
│   │   │   └── index.js
│   │   ├── CompareSlider/
│   │   │   ├── CompareSlider.jsx       # Main slider comparison component
│   │   │   ├── CompareSlider.css
│   │   │   └── index.js
│   │   ├── Legend/
│   │   │   ├── Legend.jsx              # Party color legend
│   │   │   ├── Legend.css
│   │   │   └── index.js
│   │   ├── Summary/
│   │   │   ├── Summary.jsx             # Election summary statistics
│   │   │   ├── Summary.css
│   │   │   └── index.js
│   │   └── Tooltip/
│   │       ├── Tooltip.jsx             # Hover tooltip component
│   │       ├── Tooltip.css
│   │       └── index.js
│   ├── data/
│   │   ├── electionData2020.js         # 2020 election results
│   │   ├── electionData2025.js         # 2025 election results
│   │   └── partyColors.js              # Party color definitions
│   ├── hooks/
│   │   └── useMapProjection.js         # D3 projection hook
│   ├── App.jsx                         # Main application component
│   ├── App.css
│   ├── main.jsx                        # Application entry point
│   └── index.css                       # Global styles
├── index.html
├── package.json
└── vite.config.js
```

---

## File Documentation

### Core Data Files

#### `public/data/bihar-constituencies.json`

The GeoJSON file containing Bihar's 243 assembly constituency boundaries.

**Structure:**
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[lng, lat], ...]]
      },
      "properties": {
        "ST_CODE": "10",
        "ST_NAME": "BIHAR",
        "DT_CODE": "01",
        "DIST_NAME": "PASHCHIM CHAMPARAN",
        "AC_NO": "1",
        "AC_NAME": "Valmiki Nagar",
        "PC_NO": "1",
        "PC_NAME": "VALMIKI NAGAR",
        "PC_ID": "1001"
      }
    }
  ]
}
```

**Key Properties:**
| Property | Description |
|----------|-------------|
| `AC_NO` | Assembly Constituency Number (1-243) |
| `AC_NAME` | Constituency name |
| `DIST_NAME` | District name |
| `PC_NAME` | Parliamentary Constituency name |

**To replace with different map data:**
1. Obtain GeoJSON data for your region
2. Ensure each feature has a unique identifier (like `AC_NO`)
3. Update the helper functions in `CompareSlider.jsx` and `MapLayer.jsx` to match your property names

---

#### `src/data/partyColors.js`

Defines color mappings for political parties.

```javascript
// Party color mappings
export const PARTY_COLORS = {
  // NDA Alliance
  BJP: '#FF9933',      // Saffron
  JDU: '#003366',      // Dark Blue
  LJP: '#800000',      // Maroon
  HAM: '#FF6B35',      // Orange Red
  VIP: '#4A90D9',      // Steel Blue
  
  // INDIA Alliance (Mahagathbandhan)
  RJD: '#00AA00',      // Green
  INC: '#00BFFF',      // Sky Blue
  CPI: '#FF0000',      // Red
  CPIM: '#CC0000',     // Dark Red
  
  // Others
  AIMIM: '#008000',
  BSP: '#0000FF',
  IND: '#808080',      // Independents
  OTH: '#A0A0A0',      // Other parties
};

// Full party names
export const PARTY_NAMES = {
  BJP: 'Bharatiya Janata Party',
  JDU: 'Janata Dal (United)',
  RJD: 'Rashtriya Janata Dal',
  // ... etc
};

// Alliance groupings
export const getAlliance = (party) => {
  const NDA = ['BJP', 'JDU', 'LJP', 'HAM', 'VIP'];
  const INDIA = ['RJD', 'INC', 'CPI', 'CPIM'];
  
  if (NDA.includes(party)) return 'NDA';
  if (INDIA.includes(party)) return 'INDIA';
  return 'OTHERS';
};
```

**To add a new party:**
1. Add color to `PARTY_COLORS` object
2. Add full name to `PARTY_NAMES` object
3. If part of an alliance, add to `getAlliance` function

---

#### `src/data/electionData2020.js` & `electionData2025.js`

Election results data files. Currently uses generated mock data.

**Data Structure:**
```javascript
// Constituency-wise results
export const electionData2020 = {
  'AC001': {
    winner: 'BJP',           // Party code
    candidate: 'Name',       // Winner's name
    votes: 75000,            // Votes received
    margin: 15000,           // Victory margin
    turnout: '65.5',         // Voter turnout %
  },
  'AC002': { ... },
  // ... all 243 constituencies
};

// Summary statistics
export const summary2020 = {
  totalSeats: 243,
  results: {
    BJP: 74,
    JDU: 43,
    RJD: 75,
    // ... seats won by each party
  },
  alliances: {
    NDA: 125,
    INDIA: 110,
    OTHERS: 8
  }
};
```

**To use real election data:**

1. Replace the generated data with actual results:

```javascript
// Example with real data
export const electionData2020 = {
  'AC001': {
    winner: 'JDU',
    candidate: 'Actual Winner Name',
    votes: 98234,
    margin: 12456,
    turnout: '62.3',
  },
  // Add all 243 constituencies...
};
```

2. Update the summary to match:

```javascript
export const summary2020 = {
  totalSeats: 243,
  results: {
    BJP: 74,  // Actual seats won
    JDU: 43,
    RJD: 75,
    INC: 19,
    // ... all parties
  },
  alliances: {
    NDA: 125,
    INDIA: 110,
    OTHERS: 8
  }
};
```

**Important:** The constituency code format must match between GeoJSON and election data:
- GeoJSON has `AC_NO: "1"` 
- Election data key is `AC001`
- The conversion happens in `getConstituencyCode()` function

---

### Components

#### `src/components/CompareSlider/CompareSlider.jsx`

The main component that renders two maps with a draggable slider for comparison.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `geoData` | Object | GeoJSON FeatureCollection |
| `electionData2020` | Object | Election results for left map |
| `electionData2025` | Object | Election results for right map |
| `width` | Number | Map width in pixels |
| `height` | Number | Map height in pixels |
| `onHover` | Function | Callback when constituency is hovered |
| `onLeave` | Function | Callback when mouse leaves constituency |

**Key Functions:**
```javascript
// Converts GeoJSON AC_NO to election data key format
const getConstituencyCode = (feature) => {
  if (feature.properties.AC_NO) {
    return `AC${String(feature.properties.AC_NO).padStart(3, '0')}`;
  }
  return feature.id;
};

// Gets constituency name for tooltip
const getConstituencyName = (feature) => {
  return feature.properties.AC_NAME || feature.properties.name;
};

// Gets district name for tooltip
const getDistrictName = (feature) => {
  return feature.properties.DIST_NAME || feature.properties.district;
};
```

**Usage:**
```jsx
<CompareSlider
  geoData={geoData}
  electionData2020={electionData2020}
  electionData2025={electionData2025}
  width={700}
  height={600}
  onHover={(data) => setTooltipData(data)}
  onLeave={() => setTooltipData(null)}
/>
```

---

#### `src/components/BiharMap/MapLayer.jsx`

Renders individual map paths for a single election year. Used internally by CompareSlider but can be used standalone.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `geoData` | Object | GeoJSON FeatureCollection |
| `electionData` | Object | Election results |
| `width` | Number | SVG width |
| `height` | Number | SVG height |
| `onHover` | Function | Hover callback |
| `onLeave` | Function | Leave callback |
| `clipId` | String | Optional clip path ID |
| `year` | Number | Election year |

**How it works:**
1. Creates D3 Mercator projection fitted to the GeoJSON bounds
2. Generates SVG paths for each constituency
3. Colors paths based on winning party
4. Handles mouse interactions for tooltips

---

#### `src/components/Tooltip/Tooltip.jsx`

Displays constituency details on hover.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `data` | Object | Tooltip data from hover event |
| `visible` | Boolean | Show/hide tooltip |

**Data Object Structure:**
```javascript
{
  constituency: 'Valmiki Nagar',
  district: 'PASHCHIM CHAMPARAN',
  code: 'AC001',
  result: {
    winner: 'BJP',
    candidate: 'Name',
    votes: 75000,
    margin: 15000,
    turnout: '65.5'
  },
  year: 2020,
  x: 450,  // Mouse X position
  y: 300   // Mouse Y position
}
```

---

#### `src/components/Legend/Legend.jsx`

Displays party color legend with seat counts.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `summary` | Object | Election summary with results |
| `year` | String | Year to display |

---

#### `src/components/Summary/Summary.jsx`

Shows election comparison statistics with alliance totals and party-wise swing.

**Props:**
| Prop | Type | Description |
|------|------|-------------|
| `summary2020` | Object | 2020 election summary |
| `summary2025` | Object | 2025 election summary |

---

### Main Application

#### `src/App.jsx`

The root component that:
1. Loads GeoJSON data from `/data/bihar-constituencies.json`
2. Manages tooltip state
3. Handles responsive sizing
4. Renders all child components

**State Management:**
```javascript
const [geoData, setGeoData] = useState(null);      // Map data
const [loading, setLoading] = useState(true);       // Loading state
const [tooltipData, setTooltipData] = useState(null); // Hover data
const [showLegend, setShowLegend] = useState('2025'); // Active legend year
const [mapDimensions, setMapDimensions] = useState({ width: 700, height: 600 });
```

---

## Customization Guide

### Changing Colors

Edit `src/data/partyColors.js`:

```javascript
export const PARTY_COLORS = {
  BJP: '#FF9933',  // Change to any hex color
  // Add new parties here
  NEWPARTY: '#123456',
};
```

### Adding New Election Year

1. Create new data file `src/data/electionData2030.js`:

```javascript
export const electionData2030 = {
  'AC001': { winner: 'BJP', candidate: '...', votes: 0, margin: 0, turnout: '0' },
  // ... all constituencies
};

export const summary2030 = {
  totalSeats: 243,
  results: { /* party-wise seats */ },
  alliances: { NDA: 0, INDIA: 0, OTHERS: 0 }
};
```

2. Import in `App.jsx` and pass to components

### Using Different Map (Other States/Regions)

1. Replace `public/data/bihar-constituencies.json` with your GeoJSON

2. Update helper functions in `CompareSlider.jsx`:

```javascript
const getConstituencyCode = (feature) => {
  // Match your GeoJSON property names
  return feature.properties.YOUR_ID_FIELD;
};

const getConstituencyName = (feature) => {
  return feature.properties.YOUR_NAME_FIELD;
};

const getDistrictName = (feature) => {
  return feature.properties.YOUR_DISTRICT_FIELD;
};
```

3. Update election data keys to match your GeoJSON IDs

### Styling

- **Map styles:** `src/components/CompareSlider/CompareSlider.css`
- **Tooltip styles:** `src/components/Tooltip/Tooltip.css`
- **Legend styles:** `src/components/Legend/Legend.css`
- **Summary styles:** `src/components/Summary/Summary.css`
- **Global styles:** `src/index.css`, `src/App.css`

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.2.0 | UI framework |
| react-dom | ^19.2.0 | React DOM rendering |
| d3 | ^7.9.0 | Data visualization |
| d3-geo | ^3.1.1 | Geographic projections |
| vite | ^7.2.4 | Build tool |

---

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

---

## Data Sources

- **Map Boundaries:** [HindustanTimesLabs/shapefiles](https://github.com/HindustanTimesLabs/shapefiles) - Bihar Assembly Constituencies GeoJSON
- **Election Data:** Mock data for demonstration (replace with actual ECI data for production)

---

## License

MIT License - feel free to use and modify for your projects.

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Troubleshooting

### Map not showing colors

Ensure election data keys match GeoJSON property format:
- GeoJSON: `AC_NO: "1"` 
- Election data: `'AC001': { ... }`

### Map boundaries not loading

Check browser console for fetch errors. Ensure `bihar-constituencies.json` is in `public/data/` folder.

### Tooltip not appearing

Verify `onHover` and `onLeave` callbacks are properly connected in `App.jsx`.
