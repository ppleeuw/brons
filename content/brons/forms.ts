/** Copy for the sign-in page and the contact page of the Brons site, per language. */
import type { ContactPage, SignInPage } from "./types";

type Forms = { signin: SignInPage; contact: ContactPage };

const en: Forms = {
  signin: {
    meta: { title: "Sign in | Brons", description: "Sign in to Brons." },
    title: "Sign in to Brons",
    lede: "For dealerships that work with Brons.",
    email: "E-mail address",
    password: "Password",
    submit: "Sign in",
    working: "Signing in",
    forgot: "Forgot your password?",
    error: "We could not find an account for this e-mail address.",
    help: { text: "No account yet? Brons is set up per dealership.", link: { label: "Book a demo", href: "/demo" } },
  },
  contact: {
    nav: "Contact",
    meta: { title: "Contact | Brons", description: "Ask a question about Brons or tell us about your workshop. Your message goes to the founder." },
    title: "Contact us",
    lede: "Ask a question or tell us about your workshop. You get an answer from the founder.",
    points: [
      { icon: "inbox", text: "Your message goes straight to the founder." },
      { icon: "chat", text: "Ask about the product, a pilot or privacy on the workshop floor." },
    ],
    demo: { text: "Rather see how it works?", link: { label: "Book a demo", href: "/demo" } },
    form: {
      title: "Send a message",
      name: "Name",
      company: "Dealership or company",
      email: "E-mail address",
      phone: "Phone number",
      message: "Message",
      optional: "optional",
      submit: "Send message",
      sending: "Sending",
      success: { title: "Message sent", text: "Thank you. We will get back to you by e-mail." },
      error: "Your message could not be sent. Please try again in a moment.",
      privacy: { text: "We use your details only to answer your message.", link: { label: "Privacy Policy", href: "/privacy" } },
    },
  },
};

const nl: Forms = {
  signin: {
    meta: { title: "Inloggen | Brons", description: "Inloggen bij Brons." },
    title: "Inloggen bij Brons",
    lede: "Voor dealerbedrijven die met Brons werken.",
    email: "E-mailadres",
    password: "Wachtwoord",
    submit: "Inloggen",
    working: "Bezig met inloggen",
    forgot: "Wachtwoord vergeten?",
    error: "We hebben geen account gevonden voor dit e-mailadres.",
    help: { text: "Nog geen account? Brons wordt per dealerbedrijf ingericht.", link: { label: "Demo aanvragen", href: "/demo" } },
  },
  contact: {
    nav: "Contact",
    meta: { title: "Contact | Brons", description: "Stel een vraag over Brons of vertel over uw werkplaats. Uw bericht gaat naar de oprichter." },
    title: "Neem contact op",
    lede: "Stel een vraag of vertel over uw werkplaats. U krijgt antwoord van de oprichter.",
    points: [
      { icon: "inbox", text: "Uw bericht gaat rechtstreeks naar de oprichter." },
      { icon: "chat", text: "Vraag naar het product, een pilot of privacy op de werkvloer." },
    ],
    demo: { text: "Liever zien hoe het werkt?", link: { label: "Demo aanvragen", href: "/demo" } },
    form: {
      title: "Stuur een bericht",
      name: "Naam",
      company: "Dealerbedrijf of organisatie",
      email: "E-mailadres",
      phone: "Telefoonnummer",
      message: "Bericht",
      optional: "optioneel",
      submit: "Bericht versturen",
      sending: "Bezig met versturen",
      success: { title: "Bericht verstuurd", text: "Bedankt. We reageren per e-mail." },
      error: "Uw bericht kon niet worden verstuurd. Probeer het over een moment opnieuw.",
      privacy: { text: "We gebruiken uw gegevens alleen om uw bericht te beantwoorden.", link: { label: "Privacybeleid", href: "/privacy" } },
    },
  },
};

const de: Forms = {
  signin: {
    meta: { title: "Anmelden | Brons", description: "Bei Brons anmelden." },
    title: "Bei Brons anmelden",
    lede: "Für Autohäuser, die mit Brons arbeiten.",
    email: "E-Mail-Adresse",
    password: "Passwort",
    submit: "Anmelden",
    working: "Anmeldung läuft",
    forgot: "Passwort vergessen?",
    error: "Zu dieser E-Mail-Adresse haben wir kein Konto gefunden.",
    help: { text: "Noch kein Konto? Brons wird pro Autohaus eingerichtet.", link: { label: "Demo buchen", href: "/demo" } },
  },
  contact: {
    nav: "Kontakt",
    meta: { title: "Kontakt | Brons", description: "Stellen Sie eine Frage zu Brons oder erzählen Sie von Ihrer Werkstatt. Ihre Nachricht geht an den Gründer." },
    title: "Kontakt aufnehmen",
    lede: "Stellen Sie eine Frage oder erzählen Sie von Ihrer Werkstatt. Sie erhalten eine Antwort vom Gründer.",
    points: [
      { icon: "inbox", text: "Ihre Nachricht geht direkt an den Gründer." },
      { icon: "chat", text: "Fragen zum Produkt, zu einem Pilotprojekt oder zum Datenschutz in der Werkstatt." },
    ],
    demo: { text: "Lieber sehen, wie es funktioniert?", link: { label: "Demo buchen", href: "/demo" } },
    form: {
      title: "Nachricht senden",
      name: "Name",
      company: "Autohaus oder Unternehmen",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      message: "Nachricht",
      optional: "optional",
      submit: "Nachricht senden",
      sending: "Wird gesendet",
      success: { title: "Nachricht gesendet", text: "Vielen Dank. Wir melden uns per E-Mail." },
      error: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es in einem Moment erneut.",
      privacy: { text: "Wir verwenden Ihre Angaben nur, um Ihre Nachricht zu beantworten.", link: { label: "Datenschutz", href: "/privacy" } },
    },
  },
};

export const FORMS: Record<"en" | "nl" | "de", Forms> = { en, nl, de };
