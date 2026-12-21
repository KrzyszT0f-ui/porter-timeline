import nvda from './companies/nvda.json';
import nvdaExtended from './companies/nvda-technology.json';
import nvdaEndUser from './companies/nvda-end-user.json';
import spot from './companies/spot.json';
import rya from './companies/rya.json';

export const COMPANIES = [
  nvda,
  spot,
  rya
];

const EXTENDED_FORCES_BY_COMPANY = {
  [nvda.id]: nvdaExtended.extendedForces || {}
};

const END_USER_BY_COMPANY = {
  [nvda.id]: nvdaEndUser.years || {}
};

export function getCompanyById(id) {
  return COMPANIES.find((c) => c.id === id) || COMPANIES[0];
}

export function getExtendedForcesForYear(companyId, year) {
  const yearKey = String(year);
  const byYear = EXTENDED_FORCES_BY_COMPANY[companyId];
  if (!byYear || !byYear[yearKey]) return null;

  const { labor, ...restExtended } = byYear[yearKey];
  const endUserEntry = END_USER_BY_COMPANY[companyId]?.[yearKey];

  if (endUserEntry) {
    return {
      ...restExtended,
      endUser: endUserEntry
    };
  }

  return restExtended;
}