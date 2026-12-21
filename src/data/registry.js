import nvda from './companies/nvda.json';
import nvdaTechnology from './companies/nvda-technology.json';
import nvdaEndUser from './companies/nvda-end-user.json';
import nvdaSubstitutes from './companies/nvda-substitutes.json';
import spot from './companies/spot.json';
import rya from './companies/rya.json';

export const COMPANIES = [
  nvda,
  spot,
  rya
];

const TECHNOLOGY_BY_COMPANY = {
  [nvda.id]: nvdaTechnology.years || nvdaTechnology.extendedForces || {}
};

const END_USER_BY_COMPANY = {
  [nvda.id]: nvdaEndUser.years || {}
};

const SUBSTITUTE_BY_COMPANY = {
  [nvda.id]: nvdaSubstitutes.years || {}
};


export function getCompanyById(id) {
  return COMPANIES.find((c) => c.id === id) || COMPANIES[0];
}

export function getExtendedForcesForYear(companyId, year) {
  const yearKey = String(year);
  const techEntry = TECHNOLOGY_BY_COMPANY[companyId]?.[yearKey];
  const endUserEntry = END_USER_BY_COMPANY[companyId]?.[yearKey];
  const subEntry = SUBSTITUTE_BY_COMPANY[companyId]?.[yearKey];


  if (!techEntry && !endUserEntry && !subEntry) return null;

  return {
    ...(techEntry ? { technology: techEntry } : {}),
    ...(endUserEntry ? { endUser: endUserEntry } : {}),
    ...(subEntry ? { substitutes: subEntry } : {})
  };
}