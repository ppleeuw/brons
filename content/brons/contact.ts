/** Delivery of the contact form on the Brons site.
 *
 *  The site is static, so the form posts to a form relay that forwards each message by e-mail. The recipient address is
 *  set at the relay, never in this repository or in the page: the page only carries the relay's public access key.
 *
 *  The access key below is the relay's public form id (Web3Forms calls it a public key, meant for client-side code).
 *  While `accessKey` is empty the contact page is not exported and no link points to it. */
export const CONTACT_FORM = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "49006008-32b4-43e9-bf52-7f71e0989760",
};
export const CONTACT_LIVE = CONTACT_FORM.accessKey !== "";
