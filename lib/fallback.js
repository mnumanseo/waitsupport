import { FALLBACK_LANGUAGES, shortCode, fullCodeForLangKey } from "./languages";
import { BLOGS } from "./blogs";

export const FALLBACK_LANGUAGES_DATA = FALLBACK_LANGUAGES;

// In-memory demo data mirroring supabase/seed.sql.
// Used by public pages AND admin lists when Supabase is NOT configured.
// Nothing here is saved, connect Supabase to save changes.
//
// WaitSupport: Homepage + 8 foundational pages + tool pages
// (Letter Generator, Support Pack, Evidence Pack Builder,
// Access to Work Builder) + 6 blog posts (guides).
// Every letter and tool is free and open. No account is needed.
// Blog slugs/titles/excerpts mirror lib/blogs.js exactly.

export const FALLBACK_PAGES = [
 {
 id: "00000000-0000-0000-0000-000000000001",
 slug: "",
 type: "foundational",
 title: "WaitSupport: Support First",
 language_code: "en-GB",
 meta_title: "WaitSupport: Support First | Support Letters While You Wait for an Autism or ADHD Assessment",
 meta_description: "Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Free. Every letter and tool, including the School SENCO Letter and the Support Pack with the Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Follow-up Letter and Evidence Diary.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000001",
 title: "Hero Section",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000001", name: "hero_heading", value_html: "<h1>Support letters while you wait for an autism or ADHD assessment</h1>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000002", name: "hero_subtext", value_html: "<p>Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Free. No sign-up needed.</p>", sort_order: 1 },
 ],
 },
 {
 id: "10000000-0000-0000-0000-000000000002",
 title: "How It Works",
 sort_order: 1,
 variables: [
 { id: "20000000-0000-0000-0000-000000000003", name: "how_step1_title", value_html: "<h2>1. Pick your letter</h2>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000004", name: "how_step1_text", value_html: "<p>Choose a letter, the Support Pack or the Evidence Pack Builder. Free.</p>", sort_order: 1 },
 { id: "20000000-0000-0000-0000-000000000005", name: "how_step2_title", value_html: "<h2>2. Answer a few plain questions</h2>", sort_order: 2 },
 { id: "20000000-0000-0000-0000-000000000006", name: "how_step2_text", value_html: "<p>No jargon, no long forms, just what is hard and what helps.</p>", sort_order: 3 },
 { id: "20000000-0000-0000-0000-000000000007", name: "how_step3_title", value_html: "<h2>3. Copy or download your letter</h2>", sort_order: 4 },
 { id: "20000000-0000-0000-0000-000000000008", name: "how_step3_text", value_html: "<p>A plain-English letter, ready to send. The words you type into your letter stay in your browser and are not stored by WaitSupport. Download or copy it before closing the tab. The wording is fixed; you only fill in your own details.</p>", sort_order: 5 },
 ],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000002",
 slug: "about-us",
 type: "foundational",
 title: "About Us",
 language_code: "en-GB",
 meta_title: "About Us | WaitSupport",
 meta_description: "About WaitSupport: why we built support letters for people waiting for an autism or ADHD assessment.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 { id: "10000000-0000-0000-0000-000000000003", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000009", name: "hero_heading", value_html: "<h1>About Us</h1>", sort_order: 0 }] },
 { id: "10000000-0000-0000-0000-000000000004", title: "About WaitSupport", sort_order: 1, variables: [{ id: "20000000-0000-0000-0000-000000000010", name: "about_body", value_html: "<p>WaitSupport exists for one reason: people waiting for an NHS autism or ADHD assessment should not have to wait for support. In England, school SEN support is based on need, not a diagnosis, so we help you ask for it now, in plain English. WaitSupport is not part of the NHS.</p>", sort_order: 0 }] },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000003",
 slug: "contact-us",
 type: "foundational",
 title: "Contact Us",
 language_code: "en-GB",
 meta_title: "Contact Us | WaitSupport",
 meta_description: "Contact WaitSupport with a question about a letter, the Support Pack, or the site. This form does not send yet, so nothing you type here is sent or stored. We cannot give legal or medical advice.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [{ id: "10000000-0000-0000-0000-000000000005", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000011", name: "hero_heading", value_html: "<h1>Contact Us</h1>", sort_order: 0 }] }],
 },
 {
 id: "00000000-0000-0000-0000-000000000004",
 slug: "privacy-policy",
 type: "foundational",
 title: "Privacy Policy",
 language_code: "en-GB",
 meta_title: "Privacy Policy | WaitSupport",
 meta_description: "How WaitSupport uses your data.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [{ id: "10000000-0000-0000-0000-000000000006", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000012", name: "hero_heading", value_html: "<h1>Privacy Policy</h1>", sort_order: 0 }] }],
 },
 {
 id: "00000000-0000-0000-0000-000000000005",
 slug: "terms-and-conditions",
 type: "foundational",
 title: "Terms & Conditions",
 language_code: "en-GB",
 meta_title: "Terms & Conditions | WaitSupport",
 meta_description: "Rules for using WaitSupport.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [{ id: "10000000-0000-0000-0000-000000000007", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000013", name: "hero_heading", value_html: "<h1>Terms &amp; Conditions</h1>", sort_order: 0 }] }],
 },
 {
 id: "00000000-0000-0000-0000-000000000006",
 slug: "disclaimer",
 type: "foundational",
 title: "Disclaimer",
 language_code: "en-GB",
 meta_title: "Disclaimer | WaitSupport",
 meta_description: "Disclaimer for WaitSupport.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 { id: "10000000-0000-0000-0000-000000000008", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000014", name: "hero_heading", value_html: "<h1>Disclaimer</h1>", sort_order: 0 }] },
 { id: "10000000-0000-0000-0000-000000000009", title: "Disclaimer Text", sort_order: 1, variables: [{ id: "20000000-0000-0000-0000-000000000015", name: "disclaimer_body", value_html: "<p>This is general information, not legal or medical advice. WaitSupport letters help you ask for support clearly and in writing, and they are not a diagnosis.</p>", sort_order: 0 }] },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000007",
 slug: "cookie-policy",
 type: "foundational",
 title: "Cookie Policy",
 language_code: "en-GB",
 meta_title: "Cookie Policy | WaitSupport",
 meta_description: "How WaitSupport uses cookies.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [{ id: "10000000-0000-0000-0000-000000000010", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000016", name: "hero_heading", value_html: "<h1>Cookie Policy</h1>", sort_order: 0 }] }],
 },
 {
 id: "00000000-0000-0000-0000-000000000008",
 slug: "faqs",
 type: "foundational",
 title: "FAQs",
 language_code: "en-GB",
 meta_title: "FAQs | WaitSupport",
 meta_description: "Frequently asked questions about WaitSupport.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000011",
 title: "FAQ Section",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000017", name: "faq_q1", value_html: "<h2>Do I need a diagnosis to get support?</h2>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000018", name: "faq_a1", value_html: "<p>No. Support should be based on need, not a diagnosis. Our SEN guide explains how this works for schools in England.</p>", sort_order: 1 },
 { id: "20000000-0000-0000-0000-000000000019", name: "faq_q2", value_html: "<h2>Is everything really free?</h2>", sort_order: 2 },
 { id: "20000000-0000-0000-0000-000000000020", name: "faq_a2", value_html: "<p>Yes. Every letter and tool is free, with no sign-up.</p>", sort_order: 3 },
 ],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000009",
 slug: "pack",
 type: "tool",
 title: "Support Pack",
 language_code: "en-GB",
 meta_title: "Support Pack | WaitSupport",
 meta_description: "Free. The Support Pack has nine pieces: Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Access to Work Builder, Follow-up Letter, Evidence Diary, School Meeting Script, Assessment Prep Checklist, Developmental Timeline and Documents Checklist.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000012",
 title: "Hero Section",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000021", name: "hero_heading", value_html: "<h1>The Support Pack</h1>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000022", name: "hero_subtext", value_html: "<p>Free. No sign-up needed. The Support Pack is the pack of letters and tools that help you ask for support while you wait for an autism or ADHD assessment. The School SENCO Letter is Free and is not counted in the nine pieces.</p>", sort_order: 1 },
 ],
 },
 {
 id: "10000000-0000-0000-0000-000000000013",
 title: "What's Inside",
 sort_order: 1,
 variables: [
 { id: "20000000-0000-0000-0000-000000000023", name: "pack_contents", value_html: "<h2>What is in the pack</h2><ul><li>Workplace Reasonable Adjustments Letter</li><li>EHCP Section 36 Request Letter</li><li>Access to Work Builder</li><li>Follow-up Letter</li><li>Evidence Diary</li><li>School Meeting Script</li><li>Assessment Prep Checklist</li><li>Developmental Timeline</li><li>Documents Checklist</li></ul><p>Every piece is Free. The School SENCO Letter is Free and is not counted in the nine pieces.</p>", sort_order: 0 },
 ],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000010",
 slug: "evidence-pack-builder",
 type: "tool",
 title: "Evidence Pack Builder",
 language_code: "en-GB",
 meta_title: "Evidence Pack Builder | WaitSupport",
 meta_description: "Build your evidence pack. Free: a blank Evidence Diary with five columns, Developmental Timeline prompts and a Documents Checklist, ready for school meetings and your assessment.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000014",
 title: "Hero Section",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000024", name: "hero_heading", value_html: "<h1>Evidence Pack Builder</h1>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000025", name: "hero_subtext", value_html: "<p>Build your evidence pack step by step: your diary, your timeline, and your documents checklist. That is everything to take to a meeting or an assessment.</p>", sort_order: 1 },
 ],
 },
 {
 id: "10000000-0000-0000-0000-000000000015",
 title: "What You Build",
 sort_order: 1,
 variables: [
 { id: "20000000-0000-0000-0000-000000000026", name: "builder_contents", value_html: "<h2>What you build</h2><ul><li>Evidence Diary: a blank diary you fill in yourself, with five columns: When, Where, What happened, What it affected, What helped.</li><li>Developmental Timeline: prompts from pregnancy and birth through nursery and school.</li><li>Documents Checklist: reports, referral letter, diary and meeting notes.</li></ul><p>Your diary starts blank. One labelled example shows the format, and nothing is pre-filled.</p>", sort_order: 0 },
 ],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000016",
 slug: "letter-generator",
 type: "tool",
 title: "Support Letter Generator",
 language_code: "en-GB",
 meta_title: "Support Letter Generator | WaitSupport",
 meta_description: "Make your support letters in your browser, in plain English. Free. Support is based on need, not a diagnosis. The Support Pack adds the Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Follow-up Letter and the Evidence Diary.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000021",
 title: "Hero Section",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000032", name: "hero_heading", value_html: "<h1>Support Letter Generator</h1>", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000033", name: "hero_subtext", value_html: "<p>Pick your letter and answer a few plain questions. Free. No sign-up needed. The School SENCO Letter is Free and is not counted in the nine Support Pack pieces.</p>", sort_order: 1 },
 ],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000011",
 slug: "sen-support-without-diagnosis",
 type: "blog",
 parent_id: null,
 title: "SEN Support for ADHD and Autism Without a Diagnosis",
 language_code: "en-GB",
 meta_title: "SEN Support for ADHD and Autism Without a Diagnosis | WaitSupport",
 meta_description: "Your child does not need a diagnosis to get support at school. Support should be based on need. Here is what that means, and what to ask for.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000016",
 title: "Blog Content",
 sort_order: 0,
 variables: [{ id: "20000000-0000-0000-0000-000000000027", name: "blog_content", value_html: "<h2>Support is based on need</h2><p>Many parents wait a long time for an autism or ADHD assessment. The wait can be months or years. That does not mean your child should wait for support.</p><p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis. In plain English: if your child needs help, the school should help now.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000012",
 slug: "how-to-request-ehcp-assessment",
 type: "blog",
 parent_id: null,
 title: "How to Request an EHC Needs Assessment for ADHD or Autism",
 language_code: "en-GB",
 meta_title: "How to Request an EHC Needs Assessment for ADHD or Autism | WaitSupport",
 meta_description: "An EHC needs assessment is the first step towards an EHCP. You can ask for one yourself. Here is the section 36 test, the 6-week decision, and the 20-week process.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000017",
 title: "Blog Content",
 sort_order: 0,
 variables: [{ id: "20000000-0000-0000-0000-000000000028", name: "blog_content", value_html: "<h2>What is an EHC needs assessment?</h2><p>An EHC needs assessment is a detailed look at what a child or young person needs. It is carried out by the local authority. If the assessment shows that an Education, Health and Care Plan, or EHCP, is needed, the local authority will write one.</p><p>An EHCP is a legal document. It sets out the support a child must get. It is for children who need more support than a school can give on its own through SEN support.</p><p>Under section 36 of the Children and Families Act 2014, I am requesting an EHC needs assessment. The legal test is whether (1) my child has or may have special educational needs, and (2) it may be necessary for special educational provision to be made for my child in accordance with an EHC plan.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000013",
 slug: "workplace-reasonable-adjustments",
 type: "blog",
 parent_id: null,
 title: "Reasonable Adjustments at Work for ADHD and Autism While You Wait",
 language_code: "en-GB",
 meta_title: "Reasonable Adjustments at Work for ADHD and Autism While You Wait | WaitSupport",
 meta_description: "Small changes at work can make a big difference while you wait for assessment. Here is what reasonable adjustments are, and how to ask for them.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000018",
 title: "Blog Content",
 sort_order: 0,
 variables: [{ id: "20000000-0000-0000-0000-000000000029", name: "blog_content", value_html: "<h2>What are reasonable adjustments?</h2><p>Reasonable adjustments are small changes at work that help you do your job. They remove or reduce a disadvantage you face because of a disability or health condition.</p><p>They can be simple. Written instructions, instead of spoken ones only. A quieter place to work. A timer, or a checklist. Regular breaks. A clear start to the day, with the tasks written down. Flexible deadlines, where the work allows it.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000014",
 slug: "what-to-do-if-school-says-no",
 type: "blog",
 parent_id: null,
 title: "School Says No to SEN Support for ADHD or Autism: What to Do Next",
 language_code: "en-GB",
 meta_title: "School Says No to SEN Support for ADHD or Autism: What to Do Next | WaitSupport",
 meta_description: "A no from a school is not the end of the road. Here is the step-by-step path: follow up in writing, SENCO to Headteacher to Governors, and then outside help.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000019",
 title: "Blog Content",
 sort_order: 0,
 variables: [{ id: "20000000-0000-0000-0000-000000000030", name: "blog_content", value_html: "<h2>First, get the no in writing</h2><p>If a school says no to support, ask for the reasons in writing. A spoken no is easy to forget and hard to challenge. A written no gives you something clear to work from.</p><p>Send a short follow-up letter or email. Say what you asked for, when you asked, and what was said. Then ask for the reasons for the decision in writing, and ask what the next step is.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
 },
 ],
 },
 {
 id: "00000000-0000-0000-0000-000000000015",
 slug: "how-to-keep-an-evidence-diary",
 type: "blog",
 parent_id: null,
 title: "How to Keep an Evidence Diary for ADHD and Autism",
 language_code: "en-GB",
 meta_title: "How to Keep an Evidence Diary for ADHD and Autism | WaitSupport",
 meta_description: "A short daily note can show a pattern that a single meeting cannot. Here are the five columns, one example, and what schools and clinicians accept a diary as.",
 canonical_url: "",
 featured_image: "",
 status: "published",
 publish_date: "2026-12-05T00:00:00Z",
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000020",
 title: "Blog Content",
 sort_order: 0,
 variables: [{ id: "20000000-0000-0000-0000-000000000031", name: "blog_content", value_html: "<h2>Why keep a diary?</h2><p>When you wait for an autism or ADHD assessment, a lot happens that is easy to forget. A hard morning. A good day with a clear routine. A lesson that went well because of a small change.</p><p>A diary keeps a record of those moments. One line a day is enough. Over weeks, a pattern appears. That pattern helps a school see what is hard, and what helps. It also helps at an assessment, where you will be asked for examples.</p><p>This is general information, not legal or medical advice.</p>", sort_order: 0 }],
 },
 ],
 },
 {
 // Author profile placeholder. Draft on purpose: never published
 // automatically, never in the sitemap, no public links to it.
 // Editable in Admin Panel > Author (name, optional role, initials,
 // bio paragraphs). Placeholder until a name is written there.
 id: "00000000-0000-0000-0000-000000000099",
 slug: "author",
 type: "author",
 title: "[Author name]",
 language_code: "en-GB",
 meta_title: "[Author name] | WaitSupport",
 meta_description: "",
 canonical_url: "",
 featured_image: "",
 status: "draft",
 publish_date: null,
 sections: [
 {
 id: "10000000-0000-0000-0000-000000000099",
 title: "Author Profile",
 sort_order: 0,
 variables: [
 { id: "20000000-0000-0000-0000-000000000091", name: "author_name", value_html: "[Author name]", sort_order: 0 },
 { id: "20000000-0000-0000-0000-000000000092", name: "author_role", value_html: "", sort_order: 1 },
 { id: "20000000-0000-0000-0000-000000000093", name: "author_initials", value_html: "", sort_order: 2 },
 { id: "20000000-0000-0000-0000-000000000094", name: "author_bio_1", value_html: "[Bio paragraph 1, to be written in the Admin Panel.]", sort_order: 3 },
 { id: "20000000-0000-0000-0000-000000000095", name: "author_bio_2", value_html: "[Bio paragraph 2, to be written in the Admin Panel.]", sort_order: 4 },
 { id: "20000000-0000-0000-0000-000000000097", name: "author_public", value_html: "", sort_order: 6 },
 { id: "20000000-0000-0000-0000-000000000096", name: "author_bio_3", value_html: "[Bio paragraph 3, to be written in the Admin Panel.]", sort_order: 5 },
 ],
 },
 ],
 },
];

// Keep admin/fallback blog content identical to live guides.
for (const blog of BLOGS) {
 let page = FALLBACK_PAGES.find((p) => p.type === "blog" && p.slug === blog.slug);
 if (!page) {
  page = { id: "00000000-0000-0000-0000-000000000017", slug: blog.slug, type: "blog", parent_id: null, title: blog.title, language_code: "en-GB", meta_title: blog.seoTitle, meta_description: blog.metaDescription, canonical_url: "", featured_image: "", status: "published", publish_date: `${blog.date}T00:00:00Z`, sections: [{ id: "10000000-0000-0000-0000-000000000022", title: "Blog Content", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000034", name: "blog_content", value_html: blog.bodyHtml, sort_order: 0 }] }] };
  FALLBACK_PAGES.push(page);
 } else {
  page.title = blog.title; page.meta_title = blog.seoTitle; page.meta_description = blog.metaDescription;
  if (page.sections?.[0]?.variables?.[0]) page.sections[0].variables[0].value_html = blog.bodyHtml;
 }
}
if (!FALLBACK_PAGES.some((p) => p.slug === "access-to-work-builder")) {
 FALLBACK_PAGES.push({ id: "00000000-0000-0000-0000-000000000018", slug: "access-to-work-builder", type: "tool", title: "Access to Work Builder", language_code: "en-GB", meta_title: "Access to Work Builder | WaitSupport", meta_description: "Write your Access to Work answers in plain English. Free. No sign-up needed.", canonical_url: "", featured_image: "", status: "published", publish_date: "2026-12-20T00:00:00Z", sections: [{ id: "10000000-0000-0000-0000-000000000023", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000035", name: "hero_heading", value_html: "<h1>Access to Work Builder</h1>", sort_order: 0 }, { id: "20000000-0000-0000-0000-000000000036", name: "hero_subtext", value_html: "<p>Write how work affects you and what support would help. Free. No sign-up needed.</p>", sort_order: 1 }] }] });
}

if (!FALLBACK_PAGES.some((p) => p.slug === "blog")) {
 FALLBACK_PAGES.push({ id: "00000000-0000-0000-0000-000000000019", slug: "blog", type: "foundational", title: "Guides", language_code: "en-GB", meta_title: "Guides | WaitSupport", meta_description: "Plain-English guides: SEN Support for ADHD and Autism Without a Diagnosis; School Says No to SEN Support for ADHD or Autism: What to Do Next; How to Request an EHC Needs Assessment for ADHD or Autism; Reasonable Adjustments at Work for ADHD and Autism While You Wait; Access to Work for ADHD and Autism Without a Diagnosis; and How to Keep an Evidence Diary for ADHD and Autism.", canonical_url: "", featured_image: "", status: "published", publish_date: "2026-12-20T00:00:00Z", sections: [{ id: "10000000-0000-0000-0000-000000000024", title: "Hero Section", sort_order: 0, variables: [{ id: "20000000-0000-0000-0000-000000000037", name: "eyebrow", value_html: "<p>Guides</p>", sort_order: 0 }, { id: "20000000-0000-0000-0000-000000000038", name: "hero_heading", value_html: "<h1>Guides for while you wait</h1>", sort_order: 1 }, { id: "20000000-0000-0000-0000-000000000039", name: "hero_intro", value_html: "<p>Plain-English guides for while you wait for an autism or ADHD assessment. General information, not legal or medical advice.</p>", sort_order: 2 }] }] });
}

// Default translation group: a page is its own group unless it is a
// translation, in which case the group id is the default-language page id.
for (const p of FALLBACK_PAGES) {
 if (!p.translation_group_id) p.translation_group_id = p.id;
}

export function getFallbackPageBySlug(slug, langShort) {
 // Exact full-code match first (en-US vs en-GB must never collapse),
 // short-code match only as a legacy fallback.
 const full = fullCodeForLangKey(langShort || "en", FALLBACK_LANGUAGES).toLowerCase();
 const exact = FALLBACK_PAGES.find((p) => p.slug === slug && String(p.language_code || "").toLowerCase() === full);
 if (exact) return exact;
 const key = langShort || "en";
 return FALLBACK_PAGES.find((p) => p.slug === slug && shortCode(p.language_code) === key) || null;
}

export function getFallbackPageById(id) {
 return FALLBACK_PAGES.find((p) => p.id === id) || null;
}

export function getFallbackTranslations(groupId) {
 return FALLBACK_PAGES.filter((p) => (p.translation_group_id || p.id) === groupId);
}
