import nvda from './companies/nvda.json';
import nvdaTechnology from './companies/nvda-technology.json';
import nvdaEndUser from './companies/nvda-end-user.json';
import nvdaSubstitutes from './companies/nvda-substitutes.json';
import nvdaSuppliers from './companies/nvda-suppliers.json';
import nvdaComplementors from './companies/nvda-complementors.json';
import nvdaRegulation from './companies/nvda-regulation.json';
import nvdaRivalry from './companies/nvda-rivalry.json';
import nvdaBuyers from './companies/nvda-buyers.json';
import nvdaNewEntrants from './companies/nvda-new-entrants.json';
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

const SUPPLIERS_BY_COMPANY = {
  [nvda.id]: nvdaSuppliers.years || {}
};

const COMPLEMENTORS_BY_COMPANY = {
  [nvda.id]: nvdaComplementors.years || {}
};

const REGULATION_BY_COMPANY = {
  [nvda.id]: nvdaRegulation.years || {}
};

const RIVALRY_BY_COMPANY = {
  [nvda.id]: nvdaRivalry.years || {}
};

const BUYERS_BY_COMPANY = {
  [nvda.id]: nvdaBuyers.years || {}
};

const NEW_ENTRANTS_BY_COMPANY = {
  [nvda.id]: nvdaNewEntrants.years || {}
};

export function getCompanyById(id) {
  return COMPANIES.find((c) => c.id === id) || COMPANIES[0];
}

export function getExtendedForcesForYear(companyId, year) {
  const yearKey = String(year);
  const techEntry = TECHNOLOGY_BY_COMPANY[companyId]?.[yearKey];
  const endUserEntry = END_USER_BY_COMPANY[companyId]?.[yearKey];
  const subEntry = SUBSTITUTE_BY_COMPANY[companyId]?.[yearKey];
  const supEntry = SUPPLIERS_BY_COMPANY[companyId]?.[yearKey];
  const compEntry = COMPLEMENTORS_BY_COMPANY[companyId]?.[yearKey];
  const regEntry = REGULATION_BY_COMPANY[companyId]?.[yearKey];
  const rivEntry = RIVALRY_BY_COMPANY[companyId]?.[yearKey];
  const buyEntry = BUYERS_BY_COMPANY[companyId]?.[yearKey];
  const newEntry = NEW_ENTRANTS_BY_COMPANY[companyId]?.[yearKey];

  if (
    !techEntry &&
    !endUserEntry &&
    !subEntry &&
    !supEntry &&
    !compEntry &&
    !regEntry &&
    !rivEntry &&
    !buyEntry &&
    !newEntry
  ) {
    return null;
}
  return {
    ...(techEntry ? { technology: techEntry } : {}),
    ...(endUserEntry ? { endUser: endUserEntry } : {}),
    ...(subEntry ? { substitutes: subEntry } : {}),
    ...(supEntry ? { suppliers: supEntry } : {}),
    ...(compEntry ? { complementors: compEntry } : {}),
    ...(regEntry ? { regulation: regEntry } : {}),
    ...(rivEntry ? { rivalry: rivEntry } : {}),
    ...(buyEntry ? { buyers: buyEntry } : {}),
    ...(newEntry ? { newEntrants: newEntry } : {})
  };
}