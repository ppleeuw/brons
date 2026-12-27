/** Build-time brand switch. Brons has its own proposition, pages and content (content/brons, components/brons);
 *  everything else is the Nekaf site. */
export const IS_BRONS = process.env.NEXT_PUBLIC_BRAND === "brons";
