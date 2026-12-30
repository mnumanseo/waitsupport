// WaitSupport, brand and Support Pack contents.
// Every letter and tool is free and open. No account is needed.
// Plain data only. No advertising code, no tracking code, no letter text here.

export const BRAND = {
 name: 'WaitSupport',
 domain: 'waitsupport.co.uk',
 tagline: 'Support First',
 colours: {
 navy: '#0C2D4D',
 teal: '#0E9488',
 amber: '#D97706',
 },
};

// The 8 catalogue items: the School SENCO Letter (Free,
// not counted in the pack) + 7 Support Pack entries. The Assessment
// Prep Checklist entry also covers the Developmental Timeline prompts
// and the Documents Checklist from the Evidence Pack Builder, so the
// 7 entries expand to the nine named pack pieces. Every item is Free.
// Teasers only, never full letter text.
export const PACK_ITEMS = [
 {
 id: 'school',
 title: 'School SENCO Letter',
 free: true,
 paid: false,
 teasers: [
 'Ask for SEN support based on need, not a diagnosis.',
 'Pick the difficulties that apply and get a plain-English letter.',
 'Asks for a meeting and a review date.',
 ],
 },
 {
 id: 'workplace',
 title: 'Workplace Reasonable Adjustments Letter',
 free: true,
 paid: false,
 teasers: [
 'Ask for reasonable adjustments under the Equality Act 2010.',
 'Describe difficulties in your own words in plain English.',
 'Asks for a discussion and a written reply.',
 ],
 },
 {
 id: 'ehcp',
 title: 'EHCP Section 36 Request Letter',
 free: true,
 paid: false,
 teasers: [
 'Ask the local authority for an EHC needs assessment.',
 'Sets out both parts of the section 36 test: (1) your child has or may have special educational needs, and (2) it may be necessary for special educational provision to be made in accordance with an EHC plan.',
 'Lists what the school has already tried.',
 ],
 },
 {
 id: 'access-to-work',
 title: 'Access to Work Builder',
 free: true,
 paid: false,
 teasers: [
 'Step-by-step prompts to prepare what you want to say.',
 'Covers your job, your difficulties and what helps.',
 'Covers barriers at work and support that would help.',
 ],
 },
 {
 id: 'followup',
 title: 'Follow-up Letter',
 free: true,
 paid: false,
 teasers: [
 'Follow up a letter you have already sent.',
 'Ask for the reasons for a decision in writing.',
 'Sets out the next steps in order.',
 ],
 },
 {
 id: 'evidence-diary',
 title: 'Evidence Diary',
 free: true,
 paid: false,
 teasers: [
 'A blank diary template you fill in yourself.',
 'Five columns: When, Where, What happened, What it affected, What helped.',
 'The sample shows five filled example entries across different days and times, so you can see how short dated notes build a pattern. Your own diary starts blank, and you add as many entries as you need.',
 ],
 },
 {
 id: 'meeting-script',
 title: 'School Meeting Script',
 free: true,
 paid: false,
 teasers: [
 'What to say in the first two minutes of a school meeting.',
 'Ready replies if you hear "no diagnosis" or "just wait".',
 'A short follow-up email template for after the meeting.',
 ],
 },
 {
 id: 'assessment-prep',
 title: 'Assessment Prep Checklist, Developmental Timeline and Documents Checklist',
 free: true,
 paid: false,
 teasers: [
 'A checklist of what to take to an assessment.',
 'Timeline prompts from pregnancy and birth through nursery and school.',
 'A documents checklist: reports, referral letter, diary and meeting notes.',
 ],
 },
];

export default BRAND;
