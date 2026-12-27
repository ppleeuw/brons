import type { BronsLegal } from "./legal";

const UPDATED = "Last updated: 27 December 2026";

const legal: BronsLegal = {
  privacy: {
    updated: UPDATED,
    intro: "Brons B.V. (\"Brons\", \"we\", \"us\") values the privacy of the people who visit brons.ai, use the Brons console at app.brons.ai or contact us. This policy explains what we collect, how we use it and the choices you have. By using our website or services you agree to the processing described here.",
    sections: {
      scope: { paragraphs: [
        null,
        "When Brons records and structures repair notes for a dealership, dealer group or workshop (the \"Workshop\"), the Workshop decides how and why the data of its employees and customers is processed. The Workshop is the controller under the GDPR and the business under US state privacy laws. Brons acts as processor under a data processing agreement and, for Workshops in the United States, as service provider under state privacy laws. The Workshop's own privacy notices apply to that data. We are not responsible for how our customers handle personal data.",
      ] },
      collect: { items: [
        "Contact and demo requests: name, work email, company name, type of business (dealership, dealer group or independent workshop), the brands you service, number of locations, phone number and anything you write in a message or book through our scheduling tool.",
        "Console accounts: name, email address, role, company, location and the settings you change. The console logs who changed what, so your business has an audit trail.",
        "Careers: the details in your application and CV, including anything you share through a third-party service such as LinkedIn.",
        "Correspondence: the content of emails and messages you send us, and whether you opened our emails or clicked a link in them.",
      ] },
      drivers: { title: "4. Voice notes and repair records handled for Workshops", paragraphs: [
        "Voice notes that technicians record with Brons, the transcripts and the repair stories written from them contain personal data: the voice and name of the technician, and details of the vehicle and its owner as far as they are spoken or attached to the repair order, such as license plate, VIN, mileage and the reported complaint. We process this data only on the Workshop's documented instructions and only to deliver the agreed service: transcribing, structuring, checking and presenting the repair story for review.",
        "Brons records only when a technician starts a note. Technicians are informed by the Workshop that their notes are recorded and transcribed, in line with the Workshop's policy, employment law and, where one exists, the agreement with its works council. We do not use voice notes to assess the performance of individual employees. Audio and transcripts are stored for the retention period agreed with the Workshop and are then deleted or returned.",
        "We do not sell this data. We do not use identifiable data to train general-purpose models. Where a Workshop agrees, we may use de-identified, aggregated data to improve the recognition of workshop vocabulary and measure quality. De-identified data never contains names, voices, license plates, VINs or other identifiers.",
      ] },
      share: { items: [
        "Service providers that host or process data on our behalf: cloud hosting in the EU and US, speech and language model providers under contracts that prohibit training on your data, email and scheduling tools, analytics and customer support software. Each is bound by a data processing agreement. Messages sent through the contact form on our website are forwarded to us by Web3Forms, a form service that processes them outside the EU, including in the United States.",
        "Our customers: voice notes, transcripts and repair stories are visible to the Workshop they were recorded for, and repair stories are exported to the systems the Workshop chooses, on its instruction.",
        null,
        null,
        null,
        null,
      ] },
      children: { paragraphs: [
        "Our website and console are for professionals and are not directed to children. We do not knowingly collect personal data from anyone under 16.",
      ] },
    },
  },
  terms: {
    updated: UPDATED,
    intro: "These terms govern the use of the Brons platform and services by dealerships, dealer groups, workshops and other organisations (\"Customer\", \"you\"). They apply together with each order form you sign with Brons B.V. (\"Brons\", \"we\"). Visitors to the website are also bound by section 3.",
    sections: {
      definitions: { items: [
        "Platform: the Brons software, including voice capture, transcription, the repair story editor, checks, the console, exports, apps and documentation.",
        "Voice Note: a spoken note recorded through the Platform by a technician or another user of the Customer, and its transcript.",
        "Repair Story: the structured description of a repair that the Platform drafts from Voice Notes, including complaint, cause and correction.",
        "Order Form: the document that describes the locations, brands, users, fees and term agreed with the Customer.",
        "Customer Data: all data submitted to the Platform by or for the Customer, including Voice Notes, Repair Stories, repair order and vehicle records and Personal Data.",
        "Personal Data: Customer Data that identifies a person, such as the voice and name of a technician, or the name, license plate or VIN of a vehicle owner. Personal Data is personal data under the GDPR and under US state privacy laws.",
      ] },
      services: { paragraphs: [
        "We make the Platform available and provide the professional services described in each Order Form. You are responsible for the devices, headsets, internet access and third-party systems you use to reach the Platform, including your dealer management system and the manufacturer's warranty portal.",
        "We may change the Platform to improve it, provided the changes do not materially reduce its security or performance. We provide support during business hours in the Netherlands and, for Customers in the United States, during US business hours.",
        null,
      ] },
      use: { paragraphs: [
        null,
        "You will not copy, modify, reverse engineer or resell the Platform, use it to build a competing product, probe its security without written permission, upload malicious code or use it for unlawful purposes. You will not use the Platform to record people who have not been informed, or to create a Repair Story for work that was not carried out.",
      ] },
      customer: { paragraphs: ["Because the Platform records your employees and drafts documents you submit to third parties, you agree to:"], items: [
        "inform every user that Voice Notes are recorded and transcribed, obtain any consent or approval that employment law requires, including from a works council where one exists, and record only people who use the Platform;",
        "have a qualified person review every Repair Story before it is submitted to a manufacturer, importer, insurer or customer;",
        "keep the warranty requirements and policies you provide to us current, and tell us when a manufacturer changes them;",
        "designate a warranty administrator or service manager as point of contact for operational questions;",
        "comply with the laws and contracts that apply to you, including the GDPR, US state privacy laws and your dealer and warranty agreements.",
      ] },
      safety: { title: "5. Drafts, not decisions", paragraphs: [
        "The Platform drafts Repair Stories from what your technicians say and checks them against the requirements that you and we have configured. It does not diagnose vehicles, decide whether a repair is covered by warranty or goodwill, or submit claims. Technical judgement, the accuracy of every Repair Story and the decision to submit a claim remain with you and your staff.",
        "You acknowledge that automated transcription and drafting can misunderstand speech or omit details, and that review by your staff is the safeguard. A check in the Platform is an aid, not a guarantee that a manufacturer accepts or pays a claim. You remain responsible for what your business submits to manufacturers and for the work you carry out.",
      ] },
      data: { title: "6. Customer Data and privacy", paragraphs: [
        "You own Customer Data. You grant us the right to host, process, transmit and display Customer Data solely to provide the services, support you and comply with the law. We process Personal Data only on your instructions, as processor under our data processing agreement, which forms part of these terms, and, for Customers in the United States, as your service provider under state privacy laws.",
        "We do not sell Customer Data and do not use Personal Data to train general-purpose models. With your agreement we may create de-identified, aggregated data to improve the recognition of workshop vocabulary and measure quality. Improvements to the Platform that result from processing Customer Data belong to Brons and contain no Personal Data.",
        "You will make sure you have the right to share Customer Data with us, including data taken from your dealer management system, and that you have given the notices required for us to process it.",
      ] },
      fees: { paragraphs: [
        "Fees are stated in the Order Form.",
        null,
      ] },
      term: { paragraphs: [
        null,
        "Either party may terminate immediately if the other materially breaches these terms and does not cure the breach within 15 days of notice, or becomes insolvent. On termination, access to the Platform ends and within 30 days you can export Customer Data. We delete Customer Data within 90 days after that, except where the law requires us to keep it.",
      ] },
      confidentiality: { paragraphs: [
        "Each party will keep the other's non-public information confidential, use it only to perform this agreement, and protect it with at least reasonable care. This does not cover information that is public, already known, independently developed or lawfully received from a third party. A party may disclose confidential information when required by law, after notifying the other party where permitted. These duties last three years after the agreement ends, and indefinitely for Personal Data and trade secrets.",
      ] },
      ip: { paragraphs: [
        "Brons owns the Platform and all related intellectual property. You own Customer Data, your Repair Stories and your brand. If you send us suggestions or feedback, we may use them without obligation to you. Your name and logo may be used to identify you as a customer only with your written permission.",
      ] },
      warranties: { paragraphs: [
        "We warrant that the services will be provided with reasonable skill and care, that we have the rights needed to provide the Platform, and that we maintain the security measures described in our documentation. You warrant that you have the authority to enter this agreement and the rights, consents and approvals described in sections 4 and 6.",
        "Except as stated above, the Platform is provided as is. We do not guarantee uninterrupted or error-free operation, that every Voice Note is transcribed correctly, or that a manufacturer accepts or pays a claim. AI output can be inaccurate; review by your staff is part of the service design.",
      ] },
      indemnity: { paragraphs: [
        null,
        "You will defend us against claims arising from Customer Data, the Repair Stories and claims you submit, the work you carry out, your failure to obtain required consents or approvals or to give required notices, or your use of the Platform in breach of these terms, and pay resulting damages and costs. The indemnified party must notify the other promptly, give control of the defence and cooperate reasonably.",
      ] },
      compliance: { paragraphs: [
        "Each party will comply with the laws that apply to it, including the GDPR, US state privacy laws and the employment laws that apply to recording employees at work. Our data processing agreement sets out the parties' obligations for Personal Data and prevails over these terms in case of conflict on that subject.",
      ] },
    },
  },
  safety: {
    title: "Safety and Compliance",
    updated: UPDATED,
    description: "Brons is built for accountability in the service bay: nothing invented, a person reviews every repair story, technicians decide when they are recorded, and data is handled under the GDPR with EU hosting.",
    intro: "Brons turns what a technician says during a repair into a structured repair story for warranty claims. It writes only what was said or measured, checks the story against the requirements set up for the manufacturer and hands it to a person for review. It does not diagnose vehicles, decide whether a repair is covered or submit claims. This page describes how accuracy, privacy on the workshop floor and data protection are built in.",
    sections: [
      { id: "scope", title: "1. Scope statement", paragraphs: ["Brons handles documentation: recording a spoken note, transcribing it, structuring it into complaint, cause and correction, and checking whether the required details are present. It gives no repair advice that replaces the technician's judgement, makes no warranty or goodwill decisions and sends nothing to a manufacturer on its own."] },
      { id: "accuracy", title: "2. Nothing invented", paragraphs: ["A warranty claim has to be true before it is complete."], items: ["Every sentence in a repair story traces back to the technician's spoken note or to data from the repair order.", "When a required detail is missing, Brons asks the technician or leaves the item open for review. It does not fill gaps with assumptions.", "The spoken note and its transcript stay attached to the repair story, so a reviewer can always compare."] },
      { id: "oversight", title: "3. Human review", paragraphs: ["Every repair story is reviewed by a person at the dealership, usually the warranty administrator, before it is submitted. Corrections are made in the console and logged."] },
      { id: "audit", title: "4. Audit trail", paragraphs: ["Each repair story has a history: the original voice note, the transcript, the checks that were applied with the version of the requirements, every edit with who made it and when, and the moment of approval. The dealership can show how a claim came about when the manufacturer asks."] },
      { id: "floor", title: "5. Privacy on the workshop floor", paragraphs: ["A microphone at work needs clear limits."], items: ["Brons records only when a technician starts a note. There is no continuous listening.", "Voice notes are used to document repairs. Brons provides no productivity scores and no ranking of individual technicians.", "The dealership informs its technicians and, where one exists, involves the works council before Brons is introduced. We support that process with documentation.", "Technicians can listen to their own notes and correct them."] },
      { id: "data", title: "6. Data handling and security", paragraphs: ["Security for audio, transcripts and repair records, with encryption and access controls built in."], items: ["Encryption in transit and at rest.", "Role-based access with audit logging.", "Retention periods configurable per customer, so each dealership decides how long audio, transcripts and repair stories are kept.", "GDPR compliant processing for dealerships in the EU, with a data processing agreement.", "Data residency in the EU for European customers.", "Identifiable data is not used to train general-purpose models and is never sold."] },
      { id: "transparency", title: "7. Transparency about AI", paragraphs: ["Repair stories drafted by Brons are marked as drafts until a person approves them. Users always see which text was generated and which was edited by a colleague."] },
      { id: "contact", title: "8. Questions about compliance", paragraphs: ["We are happy to discuss your requirements and to share our security and privacy documentation with your procurement team, IT team or works council. Write to legal@brons.ai or book a demo."] },
    ],
  },
};

export default legal;
