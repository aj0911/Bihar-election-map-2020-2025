// Party color mappings for Bihar elections
export const PARTY_COLORS = {
  // NDA Alliance
  BJP: '#FF9933',      // Saffron
  'JD(U)': '#003366',  // Dark Blue (official format)
  JDU: '#003366',      // Dark Blue (alternate)
  'LJP(RV)': '#800020', // Burgundy - Lok Janshakti Party (Ram Vilas)
  LJP: '#800000',      // Maroon - Original LJP
  'HAM(S)': '#FF6B35', // Orange Red - Hindustani Awam Morcha (Secular)
  HAM: '#FF6B35',      // Orange Red
  VIP: '#4A90D9',      // Steel Blue - Vikassheel Insaan Party
  RLM: '#8B4513',      // Saddle Brown - Rashtriya Lok Morcha
  
  // INDIA Alliance (Mahagathbandhan)
  RJD: '#00AA00',      // Green - Rashtriya Janata Dal
  INC: '#00BFFF',      // Sky Blue - Indian National Congress
  CPI: '#FF0000',      // Red - Communist Party of India
  'CPI(M)': '#CC0000', // Dark Red - CPI (Marxist)
  CPIM: '#CC0000',     // Dark Red (alternate)
  CPM: '#CC0000',      // Dark Red (alternate)
  'CPI(ML)L': '#8B0000', // Dark Red - CPI (ML) Liberation
  CPIML: '#8B0000',    // Dark Red (alternate)
  IIP: '#9932CC',      // Dark Orchid - Indian Inclusive Party
  
  // Grand Democratic Alliance (GDA) / Others
  AIMIM: '#008000',    // Islamic Green - All India MIM
  RLJP: '#DAA520',     // Goldenrod - Rashtriya Lok Janshakti Party
  BSP: '#0000FF',      // Blue - Bahujan Samaj Party
  JSP: '#FF4500',      // Orange Red - Jan Suraaj Party
  JJD: '#6B8E23',      // Olive Drab - Janshakti Janata Dal
  AAP: '#0066CC',      // Blue - Aam Aadmi Party
  
  // Others
  IND: '#808080',      // Gray - Independents
  OTH: '#A0A0A0',      // Light Gray - Other parties
  NOTA: '#333333',     // Dark Gray - None of the Above
};

export const PARTY_NAMES = {
  BJP: 'Bharatiya Janata Party',
  'JD(U)': 'Janata Dal (United)',
  JDU: 'Janata Dal (United)',
  RJD: 'Rashtriya Janata Dal',
  INC: 'Indian National Congress',
  'LJP(RV)': 'Lok Janshakti Party (Ram Vilas)',
  LJP: 'Lok Janshakti Party',
  'HAM(S)': 'Hindustani Awam Morcha (Secular)',
  HAM: 'Hindustani Awam Morcha',
  VIP: 'Vikassheel Insaan Party',
  RLM: 'Rashtriya Lok Morcha',
  CPI: 'Communist Party of India',
  'CPI(M)': 'CPI (Marxist)',
  CPIM: 'CPI (Marxist)',
  CPM: 'CPI (Marxist)',
  'CPI(ML)L': 'CPI (ML) Liberation',
  CPIML: 'CPI (ML) Liberation',
  IIP: 'Indian Inclusive Party',
  AIMIM: 'All India Majlis-e-Ittehadul Muslimeen',
  RLJP: 'Rashtriya Lok Janshakti Party',
  BSP: 'Bahujan Samaj Party',
  JSP: 'Jan Suraaj Party',
  JJD: 'Janshakti Janata Dal',
  AAP: 'Aam Aadmi Party',
  IND: 'Independent',
  OTH: 'Others',
  NOTA: 'None of the Above',
};

export const ALLIANCE_COLORS = {
  NDA: '#FF9933',
  MGB: '#00AA00',    // Mahagathbandhan
  GDA: '#008000',    // Grand Democratic Alliance
  OTHERS: '#808080',
};

export const getPartyColor = (party) => {
  return PARTY_COLORS[party] || PARTY_COLORS.OTH;
};

export const getAlliance = (party) => {
  // 2020 Alliance groupings
  const NDA_2020 = ['BJP', 'JD(U)', 'JDU', 'LJP', 'HAM(S)', 'HAM', 'VIP'];
  const MGB_2020 = ['RJD', 'INC', 'CPI', 'CPI(M)', 'CPIM', 'CPM', 'CPI(ML)L', 'CPIML'];
  
  // 2025 Alliance groupings (updated)
  const NDA_2025 = ['BJP', 'JD(U)', 'JDU', 'LJP(RV)', 'HAM(S)', 'HAM', 'RLM'];
  const MGB_2025 = ['RJD', 'INC', 'CPI', 'CPI(M)', 'CPIM', 'CPM', 'CPI(ML)L', 'CPIML', 'VIP', 'IIP', 'JJD'];
  const GDA = ['AIMIM', 'RLJP', 'BSP'];
  
  // Combined check (for general use)
  if (NDA_2020.includes(party) || NDA_2025.includes(party)) return 'NDA';
  if (MGB_2020.includes(party) || MGB_2025.includes(party)) return 'MGB';
  if (GDA.includes(party)) return 'GDA';
  return 'OTHERS';
};

// Get alliance for specific year
export const getAllianceByYear = (party, year) => {
  if (year === 2020) {
    const NDA = ['BJP', 'JD(U)', 'JDU', 'LJP', 'HAM(S)', 'HAM', 'VIP'];
    const MGB = ['RJD', 'INC', 'CPI', 'CPI(M)', 'CPIM', 'CPM', 'CPI(ML)L', 'CPIML'];
    
    if (NDA.includes(party)) return 'NDA';
    if (MGB.includes(party)) return 'MGB';
    return 'OTHERS';
  } else if (year === 2025) {
    const NDA = ['BJP', 'JD(U)', 'JDU', 'LJP(RV)', 'HAM(S)', 'HAM', 'RLM'];
    const MGB = ['RJD', 'INC', 'CPI', 'CPI(M)', 'CPIM', 'CPM', 'CPI(ML)L', 'CPIML', 'VIP', 'IIP', 'JJD'];
    const GDA = ['AIMIM', 'RLJP'];
    
    if (NDA.includes(party)) return 'NDA';
    if (MGB.includes(party)) return 'MGB';
    if (GDA.includes(party)) return 'GDA';
    return 'OTHERS';
  }
  return getAlliance(party);
};
