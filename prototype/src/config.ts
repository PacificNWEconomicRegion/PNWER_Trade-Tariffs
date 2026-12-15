// Site-wide settings. Rename the site here.
export const SITE_TITLE = 'Cross-Border Trade & Tariff Explorer'
export const SITE_TAGLINE = 'How U.S.–Canada trade, tariffs and USMCA affect the Pacific Northwest and Western Canada'
/** Date the tariff list (reference.ts) was last reviewed; decides what is "in effect". */
export const TARIFFS_AS_OF = '2026-12-14'

// Credit line shown at the top, in every page footer and on fact sheets. Edit or delete here.
export const SITE_CREDIT_SHOW_HEADER = true
export const SITE_CREDIT_TEAM = 'Money Movers'
export const SITE_CREDIT_SCHOOL = { name: 'Northeastern University, Seattle', url: 'https://seattle.northeastern.edu/' }
export const TEAM_MEMBERS = ['Vatsal Patel', 'Neerkamal Jaswal', 'Busra Engin', 'Yifan Qian', 'Ziyuan Ouyang', 'Chengyu Wen']
export const SHEET_CREDIT = `Prepared by the Money Movers team, ${SITE_CREDIT_SCHOOL.name}`

// PNWER logo shown in the site header and on every fact sheet. Replace public/pnwer-logo.png to update it.
export const ORG_LOGO = { src: `${import.meta.env.BASE_URL}pnwer-logo.png`, alt: 'PNWER, Pacific NorthWest Economic Region' }
/** "What businesses are saying" box on fact sheets. Off until PNWER gathers real stakeholder quotes (they go in the quotes data). */
export const SHOW_BUSINESS_QUOTES = false
