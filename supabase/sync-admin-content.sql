-- WaitSupport admin content sync: live pages/guides, English (UK) default.
delete from pages where type='blog' and slug not in ('sen-support-without-diagnosis','how-to-request-ehcp-assessment','workplace-reasonable-adjustments','what-to-do-if-school-says-no','how-to-keep-an-evidence-diary','access-to-work-adhd-autism-without-diagnosis');
insert into languages (code,full_code,name,og_locale,is_default,enabled,is_custom,sort_order) values ('en','en-GB','English (UK)','en_GB',true,true,false,0),('en-us','en-US','English (US)','en_US',false,false,false,1) on conflict (code) do update set full_code=excluded.full_code,name=excluded.name,og_locale=excluded.og_locale,is_default=excluded.is_default,enabled=excluded.enabled,sort_order=excluded.sort_order;
update languages set is_default=false, enabled=false where code='en-gb';
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000001','','foundational',null,'WaitSupport: Support First','en-GB','WaitSupport: Support First | Support Letters While You Wait for an Autism or ADHD Assessment','Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Free. Every letter and tool, including the School SENCO Letter and the Support Pack with the Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Follow-up Letter and Evidence Diary.','','','published','2026-12-05','00000000-0000-0000-0000-000000000001') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','hero_heading','<h1>Support letters while you wait for an autism or ADHD assessment</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000001','hero_subtext','<p>Waiting for an NHS autism or ADHD assessment? You do not need to wait for support. Free. No sign-up needed.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000001','How It Works',1) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000003','10000000-0000-0000-0000-000000000002','how_step1_title','<h2>1. Pick your letter</h2>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000002','how_step1_text','<p>Choose a letter, the Support Pack or the Evidence Pack Builder. Free.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000005','10000000-0000-0000-0000-000000000002','how_step2_title','<h2>2. Answer a few plain questions</h2>',2) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000006','10000000-0000-0000-0000-000000000002','how_step2_text','<p>No jargon, no long forms, just what is hard and what helps.</p>',3) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000007','10000000-0000-0000-0000-000000000002','how_step3_title','<h2>3. Copy or download your letter</h2>',4) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000008','10000000-0000-0000-0000-000000000002','how_step3_text','<p>A plain-English letter, ready to send. The words you type into your letter stay in your browser and are not stored by WaitSupport. Download or copy it before closing the tab. The wording is fixed; you only fill in your own details.</p>',5) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000002','about-us','foundational',null,'About Us','en-GB','About Us | WaitSupport','About WaitSupport: why we built support letters for people waiting for an autism or ADHD assessment.','','','published','2026-12-05','00000000-0000-0000-0000-000000000002') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000002','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000009','10000000-0000-0000-0000-000000000003','hero_heading','<h1>About Us</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000002','About WaitSupport',1) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000010','10000000-0000-0000-0000-000000000004','about_body','<p>WaitSupport exists for one reason: people waiting for an NHS autism or ADHD assessment should not have to wait for support. In England, school SEN support is based on need, not a diagnosis, so we help you ask for it now, in plain English. WaitSupport is not part of the NHS.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000003','contact-us','foundational',null,'Contact Us','en-GB','Contact Us | WaitSupport','Contact WaitSupport with a question about a letter, the Support Pack, or the site. This form does not send yet, so nothing you type here is sent or stored. We cannot give legal or medical advice.','','','published','2026-12-05','00000000-0000-0000-0000-000000000003') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-000000000003','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000005','hero_heading','<h1>Contact Us</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000004','privacy-policy','foundational',null,'Privacy Policy','en-GB','Privacy Policy | WaitSupport','How WaitSupport uses your data.','','','published','2026-12-05','00000000-0000-0000-0000-000000000004') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000006','00000000-0000-0000-0000-000000000004','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000012','10000000-0000-0000-0000-000000000006','hero_heading','<h1>Privacy Policy</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000005','terms-and-conditions','foundational',null,'Terms & Conditions','en-GB','Terms & Conditions | WaitSupport','Rules for using WaitSupport.','','','published','2026-12-05','00000000-0000-0000-0000-000000000005') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000007','00000000-0000-0000-0000-000000000005','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000013','10000000-0000-0000-0000-000000000007','hero_heading','<h1>Terms &amp; Conditions</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000006','disclaimer','foundational',null,'Disclaimer','en-GB','Disclaimer | WaitSupport','Disclaimer for WaitSupport.','','','published','2026-12-05','00000000-0000-0000-0000-000000000006') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000008','00000000-0000-0000-0000-000000000006','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000014','10000000-0000-0000-0000-000000000008','hero_heading','<h1>Disclaimer</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000009','00000000-0000-0000-0000-000000000006','Disclaimer Text',1) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000015','10000000-0000-0000-0000-000000000009','disclaimer_body','<p>This is general information, not legal or medical advice. WaitSupport letters help you ask for support clearly and in writing, and they are not a diagnosis.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000007','cookie-policy','foundational',null,'Cookie Policy','en-GB','Cookie Policy | WaitSupport','How WaitSupport uses cookies.','','','published','2026-12-05','00000000-0000-0000-0000-000000000007') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000010','00000000-0000-0000-0000-000000000007','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000016','10000000-0000-0000-0000-000000000010','hero_heading','<h1>Cookie Policy</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000008','faqs','foundational',null,'FAQs','en-GB','FAQs | WaitSupport','Frequently asked questions about WaitSupport.','','','published','2026-12-05','00000000-0000-0000-0000-000000000008') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000011','00000000-0000-0000-0000-000000000008','FAQ Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000017','10000000-0000-0000-0000-000000000011','faq_q1','<h2>Do I need a diagnosis to get support?</h2>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000018','10000000-0000-0000-0000-000000000011','faq_a1','<p>No. Support should be based on need, not a diagnosis. Our SEN guide explains how this works for schools in England.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000019','10000000-0000-0000-0000-000000000011','faq_q2','<h2>Is everything really free?</h2>',2) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000020','10000000-0000-0000-0000-000000000011','faq_a2','<p>Yes. Every letter and tool is free, with no sign-up.</p>',3) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000009','pack','tool',null,'Support Pack','en-GB','Support Pack | WaitSupport','Free. The Support Pack has nine pieces: Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Access to Work Builder, Follow-up Letter, Evidence Diary, School Meeting Script, Assessment Prep Checklist, Developmental Timeline and Documents Checklist.','','','published','2026-12-05','00000000-0000-0000-0000-000000000009') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000012','00000000-0000-0000-0000-000000000009','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000021','10000000-0000-0000-0000-000000000012','hero_heading','<h1>The Support Pack</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000022','10000000-0000-0000-0000-000000000012','hero_subtext','<p>Free. No sign-up needed. The Support Pack is the pack of letters and tools that help you ask for support while you wait for an autism or ADHD assessment. The School SENCO Letter is Free and is not counted in the nine pieces.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000013','00000000-0000-0000-0000-000000000009','What''s Inside',1) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000023','10000000-0000-0000-0000-000000000013','pack_contents','<h2>What is in the pack</h2><ul><li>Workplace Reasonable Adjustments Letter</li><li>EHCP Section 36 Request Letter</li><li>Access to Work Builder</li><li>Follow-up Letter</li><li>Evidence Diary</li><li>School Meeting Script</li><li>Assessment Prep Checklist</li><li>Developmental Timeline</li><li>Documents Checklist</li></ul><p>Every piece is Free. The School SENCO Letter is Free and is not counted in the nine pieces.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000010','evidence-pack-builder','tool',null,'Evidence Pack Builder','en-GB','Evidence Pack Builder | WaitSupport','Build your evidence pack. Free: a blank Evidence Diary with five columns, Developmental Timeline prompts and a Documents Checklist, ready for school meetings and your assessment.','','','published','2026-12-05','00000000-0000-0000-0000-000000000010') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000014','00000000-0000-0000-0000-000000000010','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000024','10000000-0000-0000-0000-000000000014','hero_heading','<h1>Evidence Pack Builder</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000025','10000000-0000-0000-0000-000000000014','hero_subtext','<p>Build your evidence pack step by step: your diary, your timeline, and your documents checklist. That is everything to take to a meeting or an assessment.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000015','00000000-0000-0000-0000-000000000010','What You Build',1) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000026','10000000-0000-0000-0000-000000000015','builder_contents','<h2>What you build</h2><ul><li>Evidence Diary: a blank diary you fill in yourself, with five columns: When, Where, What happened, What it affected, What helped.</li><li>Developmental Timeline: prompts from pregnancy and birth through nursery and school.</li><li>Documents Checklist: reports, referral letter, diary and meeting notes.</li></ul><p>Your diary starts blank. One labelled example shows the format, and nothing is pre-filled.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000016','letter-generator','tool',null,'Support Letter Generator','en-GB','Support Letter Generator | WaitSupport','Make your support letters in your browser, in plain English. Free. Support is based on need, not a diagnosis. The Support Pack adds the Workplace Reasonable Adjustments Letter, EHCP Section 36 Request Letter, Follow-up Letter and the Evidence Diary.','','','published','2026-12-05','00000000-0000-0000-0000-000000000016') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000021','00000000-0000-0000-0000-000000000016','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000032','10000000-0000-0000-0000-000000000021','hero_heading','<h1>Support Letter Generator</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000033','10000000-0000-0000-0000-000000000021','hero_subtext','<p>Pick your letter and answer a few plain questions. Free. No sign-up needed. The School SENCO Letter is Free and is not counted in the nine Support Pack pieces.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000011','sen-support-without-diagnosis','blog',null,'SEN Support for ADHD and Autism Without a Diagnosis','en-GB','','','','','published','2026-12-05','00000000-0000-0000-0000-000000000011') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000016','00000000-0000-0000-0000-000000000011','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000027','10000000-0000-0000-0000-000000000016','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> Your child does not have to wait for an autism or ADHD diagnosis to get support at school. In England, support should be based on your child''s needs, and it should start while you wait for assessment.</p></div>
<!--ws-cta-banner-->
<p><strong>This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.</strong></p>
<h2>What SEN Support is</h2>
<p>SEN support is the help a school must provide when a child needs more than usual teaching. It follows a cycle: assess, plan, do, review.</p>
<p>It can be small and practical. A quiet space to use when the classroom gets too much. A visual schedule, so your child knows what will happen each day. Instructions given one step at a time, in writing where possible. Extra time to finish work. A calm place to go at break time.</p>
<p>None of these need a diagnosis first. They need a clear picture of what is hard, and what helps.</p>
<h2>What the law and guidance say</h2>
<p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis. In plain English: if your child needs help, the school should help now.</p>
<p>The SEND Code of Practice describes SEN support as a graduated cycle of assess, plan, do, review (paragraph 6.44). That means the school should:</p>
<ol>
<li><strong>Assess</strong>: build a clear picture of your child''s needs, with you.</li>
<li><strong>Plan</strong>: agree the support, what it is meant to change, and when it will be reviewed.</li>
<li><strong>Do</strong>: put the agreed support in place in class.</li>
<li><strong>Review</strong>: check with you whether it helped, then adjust the plan and go round the cycle again.</li>
</ol>
<p>Read the guidance itself in the <a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years on GOV.UK</a>.</p>
<p>A diagnosis can be useful. It can explain a lot. But it is not the door to support. Need is the door.</p>
<h2>Steps: how to ask the school</h2>
<ol>
<li><strong>Write two short lists.</strong> First, what is hard for your child, kept concrete: "Noise in the hall at lunch makes it hard to eat" is clearer than "finds school hard". Second, what helps: ear defenders, a quiet corner, a checklist, a warning before plans change.</li>
<li><strong>Keep short, dated notes.</strong> One line a day is enough. "Tuesday, assembly, covered ears, left early." Over a few weeks a pattern appears, and that pattern helps the school see the need. Our guide on <a href="/blog/how-to-keep-an-evidence-diary">How to Keep an Evidence Diary for ADHD and Autism</a> explains a simple format.</li>
<li><strong>Ask to speak to the SENCO.</strong> The SENCO is the teacher in charge of special educational needs. You can ask in person, by email, or in a short letter.</li>
<li><strong>Agree two or three changes and a review date.</strong> Four to six weeks is a sensible time to review whether they helped.</li>
<li><strong>Follow up in writing.</strong> After the meeting, send a short email listing what was agreed and the review date. This keeps a clear record for everyone.</li>
</ol>
<p>You can start step 3 now with our <a href="/letter-generator?letter=school#letter-tool">free School SENCO Letter asking for SEN support based on need</a>. It takes about five minutes. Free. No sign-up needed.</p>
<h2>Example wording from the free SENCO Letter</h2>
<p>This is a labelled sample excerpt from the School SENCO Letter. Your own letter uses your child''s details and the changes you choose:</p>
<blockquote>
<p>I am writing to ask for SEN support for my child. My child is waiting for an autism or ADHD assessment, and needs support now, while we wait.</p>
<p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis.</p>
<p>I am asking the school to put SEN support in place now, while we wait for assessment, and to meet with me to agree that support and a date to review it.</p>
</blockquote>
<!--ws-cta-banner-->
<h2>If the school asks for a diagnosis first</h2>
<p>Some schools do ask for a diagnosis before they act. If that happens, you can say, calmly, that support should be based on need, not a diagnosis. Ask what support the school can put in place now, while you wait, and ask for the reply in writing.</p>
<p>If the answer is still no, there is a clear path inside the school first. Read our guide on <a href="/blog/what-to-do-if-school-says-no">School Says No to SEN Support for ADHD or Autism: What to Do Next</a> before you take a formal step.</p>
<p>If your child''s needs are greater than the school can meet through SEN support, you can also ask the local authority for an EHC needs assessment yourself. Our guide on <a href="/blog/how-to-request-ehcp-assessment">How to Request an EHC Needs Assessment for ADHD or Autism</a> explains the test and the timescales.</p>
<h2>Frequently asked questions</h2>
<h3>Does my child need a diagnosis to get SEN Support?</h3>
<p>No. In England, SEN support is based on need. A school should assess what your child finds hard and put support in place while any assessment is still pending.</p>
<h3>What is SEN Support?</h3>
<p>SEN support is the help a school must provide when a child needs more than usual teaching. It follows a cycle: assess, plan, do, review. The school agrees support with you, puts it in place, then reviews it with you and adjusts it.</p>
<h3>Can the school refuse support until assessment is finished?</h3>
<p>A school should not make support wait for a diagnosis. If you are told to wait, ask what can be put in place now, ask for the reasons in writing, and follow the steps in our guide on <a href="/blog/what-to-do-if-school-says-no">School Says No to SEN Support for ADHD or Autism: What to Do Next</a>.</p>
<h3>Can the school refuse because of money or funding?</h3>
<p>Many SEN support changes cost little or nothing, such as written instructions, a visual schedule or a quiet space. If funding is given as the reason, ask which specific support cannot be provided, ask for that in writing, and ask what can be tried now instead. SENDIASS in your area can give free advice on your options.</p>
<h3>How often should SEN Support be reviewed?</h3>
<p>Agree a review date when support is planned, and keep to the assess, plan, do, review cycle. Four to six weeks is a sensible first review point for a new change, so you can see together whether it helped.</p>
<h2>What to do this week</h2>
<p>Pick one thing. Write down three examples of what is hard for your child, and one change that might help. Then <a href="/letter-generator?letter=school#letter-tool">create your free School SENCO Letter</a> and ask for a short meeting. You do not need to have everything ready. You only need to start.</p>
<p>Your child is waiting for an assessment. They should not have to wait for support too.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years, GOV.UK</a> (including paragraph 6.44 on the assess, plan, do, review cycle)</li>
<li><a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">Children and Families Act 2014, section 36, legislation.gov.uk</a></li>
<li><a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">SENDIASS, free local SEND information, advice and support</a></li>
<li><a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">IPSEA, free legal advice about SEN</a></li>
</ul>
<p>This is general information, not legal or medical advice.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000012','how-to-request-ehcp-assessment','blog',null,'How to Request an EHC Needs Assessment for ADHD or Autism','en-GB','','','','','published','2026-12-05','00000000-0000-0000-0000-000000000012') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000017','00000000-0000-0000-0000-000000000012','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000028','10000000-0000-0000-0000-000000000017','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> You can ask your local authority for an EHC needs assessment yourself, and you do not need the school''s permission and you do not need a diagnosis. The local authority must decide within 6 weeks whether to assess, and the whole process to a final plan, if one is issued, should take no more than 20 weeks from your request.</p></div>
<!--ws-cta-banner-->
<p><strong>This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.</strong></p>
<h2>What an EHC needs assessment is</h2>
<p>An EHC needs assessment is a detailed look at what a child or young person needs. It is carried out by the local authority. If the assessment shows that an Education, Health and Care Plan, or EHCP, is needed, the local authority will write one.</p>
<p>An EHCP is a legal document. It sets out the support a child must get. It is for children who need more support than a school can give on its own through SEN support.</p>
<p>Asking for an assessment is not the same as getting a plan. The assessment is the first step. The local authority decides, after the assessment, whether a plan is needed.</p>
<h2>What the law says: the section 36 test</h2>
<p>Section 36 of the Children and Families Act 2014 sets the test for when a local authority must carry out an EHC needs assessment. Both parts of the test matter:</p>
<ol>
<li>the child or young person has or may have special educational needs; and</li>
<li>it may be necessary for special educational provision to be made for the child or young person in accordance with an EHC plan.</li>
</ol>
<p>"May have" is a low test. You do not have to prove your child has SEN, or prove that a plan is needed. You need to show it is possible, with clear examples of need and of the support already tried.</p>
<p>You can read the wording itself in <a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">section 36 of the Children and Families Act 2014 on legislation.gov.uk</a>, and the wider process in the <a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years on GOV.UK</a>.</p>
<h2>Steps: how to make the request</h2>
<ol>
<li><strong>Check who can ask.</strong> A parent can ask. A young person over 16 can ask for themselves. A school can also ask, but you do not need to wait for the school.</li>
<li><strong>Write a short, clear request.</strong> Say who your child is, how old they are, and which school they go to. Say that you are requesting an EHC needs assessment under section 36 of the Children and Families Act 2014.</li>
<li><strong>Give concrete examples.</strong> Three or four clear examples are better than a long list. "Needs one-to-one help to start work, every lesson" is clear. "Finds school hard" is not.</li>
<li><strong>Say what the school has already tried.</strong> Extra help in class, a visual timetable and small-group support. Say whether it helped, and for how long. This speaks to the second part of the section 36 test.</li>
<li><strong>Attach what you have.</strong> School reports, letters from the school, your diary notes. You do not need everything. Send what you have, keep a copy, and note the date you sent it.</li>
</ol>
<p>You can <a href="/letter-generator?letter=ehcp#letter-tool">build your EHCP Section 36 Request Letter in the Letter Generator</a> now. Free. No sign-up needed.</p>
<h2>Example wording from the EHCP Section 36 Request Letter</h2>
<p>This is a labelled sample excerpt from the EHCP Section 36 Request Letter. Your own letter uses your child''s details and your examples:</p>
<blockquote>
<p>I am writing to request an EHC needs assessment for my child. My child is waiting for an autism or ADHD assessment, and needs more support than the school can give on its own.</p>
<p>Under section 36 of the Children and Families Act 2014, I am requesting an EHC needs assessment. The legal test is whether (1) my child has or may have special educational needs, and (2) it may be necessary for special educational provision to be made for my child in accordance with an EHC plan.</p>
<p>I am asking the local authority to carry out an EHC needs assessment. I understand the local authority must decide within 6 weeks whether to carry out an assessment.</p>
<p>Thank you for reading this letter. Please let me know your decision, and what happens next, in writing.</p>
</blockquote>
<!--ws-cta-banner-->
<h2>Timeline: from request to final plan</h2>
<table>
<thead><tr><th>Stage</th><th>What happens</th><th>Timescale</th></tr></thead>
<tbody>
<tr><td data-label="Stage">Request</td><td data-label="What happens">You send your written request to the local authority SEND team.</td><td data-label="Timescale">Week 0</td></tr>
<tr><td data-label="Stage">Decision</td><td data-label="What happens">The local authority decides whether to carry out an assessment and tells you in writing.</td><td data-label="Timescale">Within 6 weeks of your request</td></tr>
<tr><td data-label="Stage">Assessment</td><td data-label="What happens">The local authority gathers advice from the school, health services and others who know your child, and asks for your views.</td><td data-label="Timescale">After the decision to assess</td></tr>
<tr><td data-label="Stage">Draft plan</td><td data-label="What happens">If the local authority decides to issue a plan, it sends you a draft to comment on.</td><td data-label="Timescale">Before the final plan</td></tr>
<tr><td data-label="Stage">Final plan</td><td data-label="What happens">The final EHCP is issued, if the local authority decides one is needed.</td><td data-label="Timescale">Within 20 weeks of your request</td></tr>
</tbody>
</table>
<p>Your views matter during the assessment. You know your child best, and dated notes help. Our guide on <a href="/blog/how-to-keep-an-evidence-diary">How to Keep an Evidence Diary for ADHD and Autism</a> shows a short format you can share.</p>
<h2>If the Local Authority is late or says no</h2>
<p>The 20-week timescale has limited exceptions in the regulations, for example where a child has been away from the area for a long period or there are exceptional circumstances affecting the child or parent. If your case is running late, ask the local authority in writing which exception it says applies and what the new date is. Keep a dated record, chase in writing, and get free advice from SENDIASS or IPSEA about your options, which can include a complaint to the local authority.</p>
<p>If the local authority refuses to assess, or assesses but refuses to issue a plan, it must tell you in writing with its reasons. That is a local authority decision, and it has its own challenge route:</p>
<ol>
<li><strong>Contact a mediation adviser and get a mediation certificate.</strong> You must do this before you can appeal. Taking part in mediation itself is your choice, but the certificate is a required step.</li>
<li><strong>Appeal to the SEND Tribunal if you still disagree.</strong> The deadline is 2 months from the date of the local authority''s decision letter, or 1 month from the date of the mediation certificate, whichever is later.</li>
<li><strong>Get advice early.</strong> <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">IPSEA gives free legal advice about SEN</a>, and <a href="https://www.scope.org.uk/advice-and-support/ehcp-declined-appeals-send-tribunal" target="_blank" rel="noopener noreferrer">Scope explains EHCP refusals, appeals and the SEND Tribunal</a> in plain English.</li>
</ol>
<p>This Tribunal route is for local authority decisions about assessment and plans. A school refusing day-to-day SEN support is a different problem with a different path, covered in our guide on <a href="/blog/what-to-do-if-school-says-no">School Says No to SEN Support for ADHD or Autism: What to Do Next</a>. If you have not yet asked the school for support, start with our guide on <a href="/blog/sen-support-without-diagnosis">SEN Support for ADHD and Autism Without a Diagnosis</a>.</p>
<h2>Frequently asked questions</h2>
<h3>Do I need a diagnosis to request an EHC needs assessment?</h3>
<p>No. The section 36 test is about need: whether your child has or may have SEN, and whether it may be necessary for provision to be made under an EHC plan. You do not need to have finished an autism or ADHD assessment first.</p>
<h3>Does the school have to agree before I can ask?</h3>
<p>No. A parent can request an assessment directly from the local authority. Evidence of what the school has already tried helps your request, but the school''s permission is not part of the test.</p>
<h3>How long does the whole process take?</h3>
<p>The local authority must decide within 6 weeks of your request whether to assess. If it assesses and issues a plan, the final plan should be issued within 20 weeks of your request, apart from limited exceptions in the regulations.</p>
<h3>What if the local authority refuses to assess?</h3>
<p>Ask for the reasons in writing, contact a mediation adviser to get a mediation certificate, and note the appeal deadline: 2 months from the decision letter or 1 month from the mediation certificate, whichever is later. Get free advice from SENDIASS or IPSEA before the deadline.</p>
<h3>Is an assessment the same as getting an EHCP?</h3>
<p>No. The assessment is the first step. After assessing, the local authority decides whether a plan is needed. If it decides not to issue a plan, you can challenge that decision through the mediation certificate and Tribunal route above.</p>
<h2>What to do this week</h2>
<p>Write down three examples of your child''s needs, and what the school has already tried. Then <a href="/letter-generator?letter=ehcp#letter-tool">build your EHCP Section 36 Request Letter</a> and send your request to the SEND team at your local authority. Keep a copy and note the date: the 6-week decision clock runs from your request.</p>
<p>Asking for an assessment is a right. You do not need permission from the school, and you do not need a diagnosis first.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">Children and Families Act 2014, section 36, legislation.gov.uk</a></li>
<li><a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years, GOV.UK</a></li>
<li><a href="https://www.scope.org.uk/advice-and-support/ehcp-declined-appeals-send-tribunal" target="_blank" rel="noopener noreferrer">EHCP declined, appeals and SEND tribunal, Scope</a></li>
<li><a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">IPSEA, free legal advice about SEN</a></li>
<li><a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">SENDIASS, free local SEND information, advice and support</a></li>
</ul>
<p>This is general information, not legal or medical advice.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000013','workplace-reasonable-adjustments','blog',null,'Reasonable Adjustments at Work for ADHD and Autism While You Wait','en-GB','','','','','published','2026-12-05','00000000-0000-0000-0000-000000000013') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000018','00000000-0000-0000-0000-000000000013','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000029','10000000-0000-0000-0000-000000000018','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> You can ask your employer for small changes that help you do your job while you wait for assessment, and you do not need a diagnosis to start that conversation. Under the Equality Act 2010, employers have a duty to make reasonable adjustments where a person meets the disability definition and the employer knows, or could reasonably be expected to know, about it.</p></div>
<!--ws-cta-banner-->
<p><strong>Equality Act 2010: England, Scotland and Wales.</strong> Northern Ireland has different equality law, so this guide does not cover workplaces there.</p>
<h2>What reasonable adjustments are</h2>
<p>Reasonable adjustments are small changes at work that help you do your job. They remove or reduce a disadvantage you face because of a disability or health condition.</p>
<p>They can be simple. Written instructions, instead of spoken ones only. A quieter place to work. A timer, or a checklist. Regular breaks. A clear start to the day, with the tasks written down. Flexible deadlines, where the work allows it.</p>
<p>They are not special treatment. They are changes that let you do the same job, well. Many adjustments cost little or nothing. Most are about how work is organised, not about new equipment.</p>
<h2>What the law says: the Equality Act 2010</h2>
<p>Under the Equality Act 2010, employers have a duty to make reasonable adjustments. That duty applies where the person meets the Equality Act disability definition and the employer knows, or could reasonably be expected to know, about it.</p>
<p>In plain English, the disability definition has two key parts:</p>
<ul>
<li><strong>Substantial effect</strong>: a physical or mental impairment has a substantial adverse effect on your ability to carry out normal day-to-day activities. "Substantial" means more than minor or trivial.</li>
<li><strong>Long-term effect</strong>: the effect has lasted, or is likely to last, 12 months or more.</li>
</ul>
<p>Waiting for an assessment does not, by itself, decide whether the definition is met. What matters is the effect on your day-to-day activities, including at work. <a href="https://www.acas.org.uk/reasonable-adjustments" target="_blank" rel="noopener noreferrer">Acas explains reasonable adjustments at work</a> in plain English, including examples of changes employers can make.</p>
<p>That knowledge part matters too. The duty does not apply automatically in every case. This is why it helps to tell your employer, in writing, what is hard and what helps. See the disclosure section below.</p>
<h2>Do I have to disclose that I am waiting for an assessment?</h2>
<p>What you share is your choice. A practical approach is barrier first, label later: describe what is hard at work and the change that would help, rather than starting with a condition name or an assessment you are still waiting for.</p>
<ul>
<li><strong>Who to tell:</strong> your manager, Human Resources, or occupational health if your employer has it. Pick the route you trust most, and ask who else will be told.</li>
<li><strong>How much to tell:</strong> enough to explain the barrier and the adjustment. "I lose track of spoken instructions with more than two steps, so written instructions help me get work right" says what an employer needs to act.</li>
<li><strong>Put it in writing:</strong> a short letter or email keeps a clear record of what you asked for and when. You can talk first, then follow up in writing.</li>
</ul>
<p>If your employer asks for medical evidence, ask what they need and why, and get advice before sharing more than you are comfortable with. Acas gives free workplace advice.</p>
<h2>Steps: how to ask</h2>
<ol>
<li><strong>Write two short lists.</strong> First, what is hard at work, concrete and tied to your job. Second, what helps: written instructions, a checklist for the day, a quiet space for focused work, a short break every hour, a warning before a meeting changes time.</li>
<li><strong>Pick two or three changes to ask for first.</strong> It is easier to agree a small change, try it, and review it, than to ask for everything at once.</li>
<li><strong>Ask for a discussion</strong> with your manager or HR, in person or in a short letter.</li>
<li><strong>Agree a trial and a review date,</strong> and ask for the reply in writing.</li>
</ol>
<p>You can <a href="/letter-generator?letter=workplace#letter-tool">build your Workplace Reasonable Adjustments Letter in the Letter Generator</a> and adapt it to the barriers and changes on your lists. Free. No sign-up needed.</p>
<h2>Example wording from the Workplace Reasonable Adjustments Letter</h2>
<p>This is a labelled sample excerpt from the Workplace Reasonable Adjustments Letter. Your own letter uses your job, your barriers and the changes you choose:</p>
<blockquote>
<p>I am writing to ask for reasonable adjustments at work. I am waiting for an autism or ADHD assessment, and some small changes would help me do my job well while I wait.</p>
<p>Under the Equality Act 2010, employers have a duty to make reasonable adjustments.</p>
<p>I understand this duty applies where a person meets the Equality Act disability definition and the employer knows, or could reasonably be expected to know, about it. It does not apply automatically in every case.</p>
</blockquote>
<!--ws-cta-banner-->
<h2>Access to Work: help with extra costs</h2>
<p>Access to Work is a government scheme that can help with the extra costs of working when you have a disability or health condition. It is separate from asking your employer for adjustments, and it can help with things like support, equipment, or travel.</p>
<p>GOV.UK states that you do not need to be diagnosed with a condition to apply. Check the current rules on the <a href="https://www.gov.uk/access-to-work/eligibility" target="_blank" rel="noopener noreferrer">GOV.UK Access to Work eligibility page</a> before you apply.</p>
<p>Our guide on <a href="/blog/access-to-work-adhd-autism-without-diagnosis">Access to Work for ADHD and autism without a diagnosis</a> explains what to write on your application, with example wording. You can also <a href="/access-to-work-builder">use the Access to Work Builder</a>, tick the barriers that apply at work and turn them into clear wording for your application. It is not an application itself; it helps you get ready to apply through GOV.UK.</p>
<h2>If the answer is no</h2>
<p>Sometimes an employer says no, or says a change is not possible. Ask for the reasons in writing. Ask what else could be tried instead. There may be a different change that helps just as much.</p>
<p>If you still cannot agree, raise it with HR. If that does not resolve it, you can raise a grievance, a formal complaint inside your workplace. After that, you can contact Acas, which offers free advice and help to resolve workplace disputes. In some cases, people go on to an Employment Tribunal, but that is a later step with strict time limits, and you should get advice first.</p>
<p>Keeping short, dated notes of what is hard and what helps strengthens any of these steps. Our guide on <a href="/blog/how-to-keep-an-evidence-diary">How to Keep an Evidence Diary for ADHD and Autism</a> includes an adult workplace example.</p>
<h2>Frequently asked questions</h2>
<h3>Do I need a diagnosis to ask for reasonable adjustments?</h3>
<p>No. You can ask for a conversation about adjustments while you wait for assessment. The Equality Act duty depends on the effect on your day-to-day activities and on what your employer knows, not on a label alone.</p>
<h3>What counts as "substantial" and "long-term"?</h3>
<p>Substantial means more than minor or trivial. Long-term means the effect has lasted, or is likely to last, 12 months or more. Both parts, and the effect on normal day-to-day activities, are part of the Equality Act disability definition.</p>
<h3>Do I have to tell my employer I am waiting for an assessment?</h3>
<p>What you share is your choice. Describing the barrier and the change that helps, barrier first, label later, often gives an employer enough to act. Putting the request in writing keeps a clear record.</p>
<h3>What if my employer asks for medical evidence?</h3>
<p>Ask what they need and why, and get free advice from Acas before sharing more than you are comfortable with. Occupational health, if your employer has it, is another route for discussing adjustments.</p>
<h3>Can I apply for Access to Work without a diagnosis?</h3>
<p>Yes. GOV.UK states that you do not need to be diagnosed with a condition to apply for Access to Work. Check the eligibility page for the current rules on work, hours and benefits.</p>
<h2>What to do this week</h2>
<p>Write down three things that are hard at work, and one change that might help each one. Then <a href="/letter-generator?letter=workplace#letter-tool">build your Workplace Reasonable Adjustments Letter</a> and ask for a short discussion with your manager or HR. You do not need to have all the answers. You only need to start the conversation.</p>
<p>If you are also a parent waiting for your child''s assessment, our guide on <a href="/blog/sen-support-without-diagnosis">SEN Support for ADHD and Autism Without a Diagnosis</a> covers the school side in England.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.acas.org.uk/reasonable-adjustments" target="_blank" rel="noopener noreferrer">Reasonable adjustments at work, Acas</a></li>
<li><a href="https://www.gov.uk/access-to-work/eligibility" target="_blank" rel="noopener noreferrer">Access to Work: eligibility, GOV.UK</a></li>
</ul>
<p>This is general information, not legal or medical advice.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000014','what-to-do-if-school-says-no','blog',null,'School Says No to SEN Support for ADHD or Autism: What to Do Next','en-GB','','','','','published','2026-12-05','00000000-0000-0000-0000-000000000014') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000019','00000000-0000-0000-0000-000000000014','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000030','10000000-0000-0000-0000-000000000019','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> First, work out who said no. If the school refused day-to-day SEN support, the route stays inside the school: SENCO, then Headteacher, then Governors and the school complaints procedure, with free help from SENDIASS. If the local authority refused an EHC needs assessment or a plan, that is a different decision with a different route: mediation certificate, then the SEND Tribunal. The Tribunal does not hear complaints about a school refusing SEN support.</p></div>
<!--ws-cta-banner-->
<p><strong>This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.</strong></p>
<h2>Who said no? Your next step</h2>
<table>
<thead><tr><th>Who said no?</th><th>Your next step</th></tr></thead>
<tbody>
<tr><td data-label="Who said no?">The school refused SEN support, or said wait for a diagnosis</td><td data-label="Your next step">SENCO → Headteacher → Governors → school complaints procedure. Ask SENDIASS for free advice at any point.</td></tr>
<tr><td data-label="Who said no?">The local authority refused an EHC needs assessment</td><td data-label="Your next step">Contact a mediation adviser and get a mediation certificate, then appeal to the SEND Tribunal within the deadline.</td></tr>
<tr><td data-label="Who said no?">The local authority assessed but refused to issue an EHCP</td><td data-label="Your next step">Contact a mediation adviser and get a mediation certificate, then appeal to the SEND Tribunal within the deadline.</td></tr>
</tbody>
</table>
<p>Keeping these two routes separate matters. Sending a school-support complaint to the Tribunal, or treating a local authority refusal as a school complaint, wastes time, and Tribunal appeals have deadlines.</p>
<h2>What the law and guidance say</h2>
<p>Under the SEND Code of Practice and the Children and Families Act 2014, SEN support should be provided based on need, not a diagnosis. The <a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years on GOV.UK</a> sets out how schools should assess, plan, do and review support.</p>
<p>EHC needs assessments are a local authority decision under <a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">section 36 of the Children and Families Act 2014</a>. That is why a refusal to assess follows the mediation and Tribunal route, not the school complaints route. Our guide on <a href="/blog/how-to-request-ehcp-assessment">How to Request an EHC Needs Assessment for ADHD or Autism</a> explains that test and the 6-week and 20-week timescales.</p>
<h2>Route 1: the school said no to support</h2>
<ol>
<li><strong>Get the no in writing.</strong> A spoken no is easy to forget and hard to challenge. Send a short follow-up letter or email: what you asked for, when, and what was said. Ask for the reasons in writing and for the next step.</li>
<li><strong>Meet the SENCO.</strong> The SENCO is the teacher in charge of special educational needs. Many problems can be solved in a calm meeting where you agree two or three changes and a review date. If you have not asked yet, our guide on <a href="/blog/sen-support-without-diagnosis">SEN Support for ADHD and Autism Without a Diagnosis</a> shows what to ask for.</li>
<li><strong>Ask the Headteacher.</strong> Say what you asked for, what the SENCO said, and what you would like the Headteacher to do. Ask for a reply in writing.</li>
<li><strong>Write to the Governors.</strong> Every school has a governing body. Write to the Chair of Governors with what happened, step by step, and what you are asking for.</li>
<li><strong>Use the school complaints procedure.</strong> Ask the school for a copy. It sets out how to make a formal complaint and how it will be handled.</li>
<li><strong>Get free help alongside.</strong> <a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">SENDIASS gives free local SEND information, advice and support</a> and can help you prepare for meetings. <a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">IPSEA gives free legal advice about SEN</a>.</li>
</ol>
<p>At each step, stay calm and specific. "My child needs a quiet space at lunch, and I asked for this on 3 November" is stronger than "the school is not helping". Keep a copy of everything, with dates, and note who was at each meeting and what was agreed.</p>
<h2>Example wording from the Follow-up Letter</h2>
<p>This is a labelled sample excerpt from the Follow-up Letter. Your own letter uses your dates and what you asked for:</p>
<blockquote>
<p><strong>Alternative opening 1:</strong> I am writing to follow up on my earlier letter. I have not yet had a full reply, and I would like to know what happens next.</p>
<p><strong>Alternative opening 2:</strong> I am writing to follow up on my letter dated [date of your first letter] and to ask for the reasons for your decision in writing.</p>
<p>Thank you for reading this letter. I look forward to your written reply.</p>
</blockquote>
<p>You can <a href="/letter-generator?letter=followup#letter-tool">build your Follow-up Letter in the Letter Generator</a> now. Free. No sign-up needed.</p>
<p>Already sent a letter and had no reply? <a href="/letter-generator?letter=followup#letter-tool">Build your Follow-up Letter</a>.</p>
<!--ws-cta-banner-->
<h2>Route 2: the Local Authority said no</h2>
<p>If the local authority refused to carry out an EHC needs assessment, or assessed and then refused to issue an EHCP, the decision letter should explain your challenge rights. The route is:</p>
<ol>
<li><strong>Contact a mediation adviser and get a mediation certificate.</strong> This step is required before an appeal. Taking part in mediation itself is your choice.</li>
<li><strong>Appeal to the SEND Tribunal if you still disagree.</strong> The deadline is 2 months from the date of the local authority''s decision letter, or 1 month from the date of the mediation certificate, whichever is later.</li>
<li><strong>Get advice before the deadline.</strong> IPSEA and SENDIASS can help you check whether your case is one the Tribunal can hear and what to prepare. <a href="https://www.scope.org.uk/advice-and-support/ehcp-declined-appeals-send-tribunal" target="_blank" rel="noopener noreferrer">Scope explains EHCP refusals, appeals and the SEND Tribunal</a> in plain English.</li>
</ol>
<p>Remember what this route is for: local authority decisions about EHC assessment and plans. It is not the route for a school refusing SEN support. That stays with Route 1 above.</p>
<h2>Frequently asked questions</h2>
<h3>The school said wait for a diagnosis. What do I do?</h3>
<p>Ask what support can be put in place now, based on need, and ask for the reply in writing. If the answer stays no, follow Route 1: SENCO, Headteacher, Governors, then the school complaints procedure, with SENDIASS advice alongside.</p>
<h3>Can I appeal to the SEND Tribunal if the school refuses support?</h3>
<p>No. The Tribunal hears appeals about local authority decisions, such as refusing an EHC needs assessment or refusing to issue a plan. A school refusing SEN support is dealt with through the school route: SENCO, Headteacher, Governors and the complaints procedure.</p>
<h3>The Local Authority refused to assess. What is my deadline?</h3>
<p>First contact a mediation adviser and get a mediation certificate. The appeal deadline is then 2 months from the decision letter or 1 month from the mediation certificate, whichever is later. Get advice from IPSEA or SENDIASS early so you do not miss it.</p>
<h3>Do I have to take part in mediation?</h3>
<p>You must contact a mediation adviser and get the certificate before you can appeal. Whether you take part in mediation itself is your choice.</p>
<h3>Who can help me for free?</h3>
<p>SENDIASS gives free, impartial local advice and can help with meetings. IPSEA gives free legal advice about SEN. Contact either before a formal step, whichever route you are on.</p>
<h2>What to do this week</h2>
<p>Write down who said no, when, and what exactly was refused. If it was the school, send your follow-up letter asking for reasons in writing. You can <a href="/letter-generator?letter=followup#letter-tool">build your Follow-up Letter</a> to help you draft it. If it was the local authority, note the date on the decision letter and contact a mediation adviser and SENDIASS or IPSEA straight away, so your appeal deadline is protected.</p>
<p>A no is not the end. It is the start of the next step, as long as you take the right route.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years, GOV.UK</a></li>
<li><a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">Children and Families Act 2014, section 36, legislation.gov.uk</a></li>
<li><a href="https://www.scope.org.uk/advice-and-support/ehcp-declined-appeals-send-tribunal" target="_blank" rel="noopener noreferrer">EHCP declined, appeals and SEND tribunal, Scope</a></li>
<li><a href="https://www.ipsea.org.uk/pages/category/what-we-do" target="_blank" rel="noopener noreferrer">IPSEA, free legal advice about SEN</a></li>
<li><a href="https://councilfordisabledchildren.org.uk/node/667" target="_blank" rel="noopener noreferrer">SENDIASS, free local SEND information, advice and support</a></li>
</ul>
<p>This is general information, not legal or medical advice.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000015','how-to-keep-an-evidence-diary','blog',null,'How to Keep an Evidence Diary for ADHD and Autism','en-GB','','','','','published','2026-12-05','00000000-0000-0000-0000-000000000015') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000020','00000000-0000-0000-0000-000000000015','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000031','10000000-0000-0000-0000-000000000020','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> Keep short, dated notes of what happened, what it affected, and what helped. One line a day is enough. Over a few weeks a pattern appears, and that pattern helps a school, an employer or a clinician see the need clearly.</p></div>
<!--ws-cta-banner-->
<p><strong>This guide covers England. SEN law is different in Scotland, Wales and Northern Ireland.</strong> The diary format itself also works for adults at work, and an adult example is included below. For work evidence, the Equality Act 2010 covers England, Scotland and Wales.</p>
<h2>Why keep a diary?</h2>
<p>When you wait for an autism or ADHD assessment, a lot happens that is easy to forget. A hard morning. A good day with a clear routine. A lesson, or a meeting, that went well because of a small change.</p>
<p>A diary is supporting evidence. It is not proof of a diagnosis, and it should never be described as that. It is a record of what happened, when it happened, and what helped. That is useful in itself, for a SENCO meeting, an EHC needs assessment request, a workplace adjustments discussion, or the assessment itself.</p>
<h2>What the guidance says about evidence of need</h2>
<p>Support decisions are based on need, and need is shown with examples. The <a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years on GOV.UK</a> describes schools assessing need with parents and reviewing support over time, and dated notes give that cycle something concrete to work from. For an EHC needs assessment, <a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">section 36 of the Children and Families Act 2014</a> asks whether a child has or may have SEN and whether provision under a plan may be necessary; clear examples of need and of support already tried speak to both parts.</p>
<p>At work, the same notes help you describe barriers and adjustments in concrete terms. Our guide on <a href="/blog/workplace-reasonable-adjustments">Reasonable Adjustments at Work for ADHD and Autism While You Wait</a> explains what to ask for and how.</p>
<h2>Steps: the five columns</h2>
<ol>
<li><strong>When</strong>: the date and time.</li>
<li><strong>Where</strong>: where it happened, such as "Maths class", "at home, homework time", or "team meeting".</li>
<li><strong>What happened</strong>: in plain words, what you saw.</li>
<li><strong>What it affected</strong>: work left incomplete, a missed lesson, a deadline missed.</li>
<li><strong>What helped</strong>: ear defenders, a checklist, a quiet space. If nothing helped, write that too. "Nothing helped" is useful information.</li>
</ol>
<p>Keep each entry short. One or two lines per column is enough. Aim for a few entries a week, on the days that matter, and write the good days too: "Visual schedule used, finished work on time" shows what helps, which is often the most useful part. Write what you saw, not what you think it means: "Covered ears and left the hall" is a fact a school or clinician can use.</p>
<p>You can start with our <a href="/evidence-pack-builder">Evidence Pack Builder for diary notes and supporting evidence</a>. The words you type into your notes stay in your browser and are not stored by WaitSupport. Download or copy your notes before closing the tab.</p>
<h2>Example entries: school and work</h2>
<p>These are labelled examples only, to teach the format. They are not real entries, and your diary starts blank.</p>
<blockquote>
<p><strong>School example.</strong> When: 12 Nov 2026, 10:30 am. Where: Maths class. What happened: Noise in class caused a headache and work was left unfinished. What it affected: Work was left incomplete. What helped: Ear defenders helped within 10 minutes.</p>
<p><strong>Adult workplace example.</strong> When: 12 Nov 2026, 2:00 pm. Where: Team meeting, open-plan office. What happened: Three spoken instructions given at once; two were forgotten by the end of the meeting. What it affected: Started the wrong task and lost an hour. What helped: Manager emailed the actions as a short written list, and the work was finished the same day.</p>
</blockquote>
<p>Notice how short they are. Date, place, what happened, what it affected, what helped. Your own entries should look like this: short, dated, and honest.</p>
<!--ws-cta-banner-->
<h2>Keeping your diary safe</h2>
<ul>
<li><strong>Store it somewhere private.</strong> A notebook at home or a file only you can open. Diary entries can include sensitive details about your child, or about you at work.</li>
<li><strong>Share a summary, not the whole diary.</strong> A one-page summary of the pattern, with a few example entries, is usually more useful in a meeting than handing over every page, and it keeps private details private.</li>
<li><strong>Choose what each person needs.</strong> A SENCO needs school examples. An employer needs workplace barriers and what helps. Neither needs your full family or medical history.</li>
<li><strong>Keep a copy.</strong> If you send a summary or selected entries, keep a dated copy of exactly what you sent.</li>
</ul>
<h2>What schools, employers and clinicians accept it as</h2>
<p>A diary is accepted as supporting evidence. It supports what you say about needs, shows a pattern over time in your own words, and gives clear examples for meetings and assessments.</p>
<p>It is not a diagnosis. It does not prove autism or ADHD, and no diary can do that. Only an assessment can do that. What a diary does is make the wait productive: when you ask for support now, you can show the pattern instead of relying on memory.</p>
<p>Pair your notes with a clear written ask. Parents can start with our guide on <a href="/blog/sen-support-without-diagnosis">SEN Support for ADHD and Autism Without a Diagnosis</a> and the free SENCO Letter. If support is refused, our guide on <a href="/blog/what-to-do-if-school-says-no">School Says No to SEN Support for ADHD or Autism: What to Do Next</a> explains the next steps.</p>
<h2>Frequently asked questions</h2>
<h3>How often should I write in the diary?</h3>
<p>A few entries a week, on the days that matter, is enough. One line a day on hard or good days builds a clear pattern without becoming another job.</p>
<h3>What should I write if nothing helped?</h3>
<p>Write "Nothing helped". That is useful evidence too. It shows the current support is not enough and something different needs to be tried.</p>
<h3>Does a diary prove autism or ADHD?</h3>
<p>No. A diary is supporting evidence of need and pattern. It does not diagnose, and it should never be presented as proof of a diagnosis.</p>
<h3>Should I hand over the whole diary?</h3>
<p>Usually a short summary with a few example entries is better. It is clearer to read, and it keeps sensitive details private. Keep a dated copy of anything you share.</p>
<h3>Can adults use an evidence diary at work?</h3>
<p>Yes. Short dated notes of barriers, what they affected and what helped make a workplace adjustments request concrete. The adult example above shows the same five columns used at work.</p>
<h2>How to start</h2>
<p>Start today. Write one short entry about today, using the five columns, in the <a href="/evidence-pack-builder">Evidence Pack Builder</a> or in a notebook. After a month, read your entries back. You will see a pattern you could not see day by day.</p>
<p>That pattern is the point of the diary. It turns a long wait into a clear record, and a clear record into a stronger, clearer request for support.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.gov.uk/government/publications/send-code-of-practice-0-to-25" target="_blank" rel="noopener noreferrer">SEND Code of Practice: 0 to 25 years, GOV.UK</a></li>
<li><a href="https://www.legislation.gov.uk/ukpga/2014/6/section/36" target="_blank" rel="noopener noreferrer">Children and Families Act 2014, section 36, legislation.gov.uk</a></li>
<li><a href="https://www.acas.org.uk/reasonable-adjustments" target="_blank" rel="noopener noreferrer">Reasonable adjustments at work, Acas</a></li>
</ul>
<p>This is general information, not legal or medical advice.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000099','author','author',null,'[Author name]','en-GB','[Author name] | WaitSupport','','','','draft',null,'00000000-0000-0000-0000-000000000099') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000099','00000000-0000-0000-0000-000000000099','Author Profile',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000091','10000000-0000-0000-0000-000000000099','author_name','[Author name]',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000092','10000000-0000-0000-0000-000000000099','author_role','',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000093','10000000-0000-0000-0000-000000000099','author_initials','',2) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000094','10000000-0000-0000-0000-000000000099','author_bio_1','[Bio paragraph 1, to be written in the Admin Panel.]',3) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000095','10000000-0000-0000-0000-000000000099','author_bio_2','[Bio paragraph 2, to be written in the Admin Panel.]',4) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000097','10000000-0000-0000-0000-000000000099','author_public','',6) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000096','10000000-0000-0000-0000-000000000099','author_bio_3','[Bio paragraph 3, to be written in the Admin Panel.]',5) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000017','access-to-work-adhd-autism-without-diagnosis','blog',null,'Access to Work for ADHD and Autism Without a Diagnosis: What to Write on Your Application','en-GB','Access to Work for ADHD and Autism Without a Diagnosis | WaitSupport','Access to Work for ADHD and autism without a diagnosis: what to write about how work affects you, with example wording and the free Access to Work Builder.','','','published','2026-12-20','00000000-0000-0000-0000-000000000017') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000022','00000000-0000-0000-0000-000000000017','Blog Content',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000034','10000000-0000-0000-0000-000000000022','blog_content','<div class="ws-notice"><p><strong>Short answer:</strong> If you are waiting for an ADHD or autism assessment, or think you may have ADHD, autism, or both, you do not need a diagnosis to apply for Access to Work. GOV.UK says: "You do not need to be diagnosed with a condition to apply." What matters is how your condition affects your work and what support would help. This guide shows you how to write that part, the part most people get stuck on.</p></div>
<!--ws-cta-banner-->
<p><strong>This guide covers England, Scotland and Wales.</strong> Northern Ireland has a different scheme.</p>
<h2>What Access to Work is</h2>
<p>Access to Work is a government grant that can help you get or stay in work if a physical or mental health condition or disability means you need support to do your job. It can help with things like specialist equipment and software, a support worker or coach, and travel to work if public transport is difficult for you.</p>
<p>It is separate from your employer''s duty to make reasonable adjustments. That duty applies where a person meets the Equality Act disability definition and the employer knows, or could reasonably be expected to know, about it. It does not apply automatically in every case. Access to Work can fund support beyond those adjustments. If you have not asked your employer yet, our guide to <a href="/blog/workplace-reasonable-adjustments">Reasonable Adjustments at Work for ADHD and Autism While You Wait</a> explains how to start that conversation.</p>
<h2>Can I apply while I wait for an ADHD or autism assessment?</h2>
<p>Yes. You do not need to wait for your assessment, and you do not need a formal diagnosis to apply. You need to be 16 or over, in paid work or about to start or return to paid work in the next 12 weeks, and live and work in England, Scotland or Wales. Northern Ireland has a different scheme. If you are self-employed, your business needs a turnover of at least £6,500. If you are a civil servant, your employer provides the support instead, so you cannot apply for Access to Work.</p>
<p>You may be asked to explain your needs in more detail later in the process. That is normal. The application is about the effect on your work, not about proving a label.</p>
<h2>How to apply, step by step</h2>
<ol>
<li><strong>Check you are eligible</strong> on the <a href="https://www.gov.uk/access-to-work/eligibility" target="_blank" rel="noopener noreferrer">GOV.UK Access to Work eligibility page</a> and read what Access to Work can and cannot pay for.</li>
<li><strong>Get your details ready:</strong> your contact details, workplace address and postcode, your National Insurance number if you have one, and, if you are employed, a workplace contact who can confirm you work there. They will not be contacted without your permission. If you are self-employed, you will need your Unique Taxpayer Reference.</li>
<li><strong>Write your difficulties before you open the form.</strong> This is the hard part, and the next section shows you how. Writing it first, in your own time, is easier than typing into the form under pressure.</li>
<li><strong>Apply online or by phone</strong> through GOV.UK. You will need a GOV.UK One Login for the online service.</li>
<li><strong>Wait for contact and a decision.</strong> Access to Work may arrange an assessment of your needs. Scope reported delays in processing applications in December 2026, so apply as early as you can. While you wait, ask your employer about adjustments you need now, and you do not have to wait for an Access to Work decision before starting that conversation.</li>
<li><strong>Do not buy anything first.</strong> Apply before you incur costs. Support you put in place before applying is not covered, so wait for the decision before spending money you hope to claim back.</li>
</ol>
<h2>What to write: barrier, effect, support</h2>
<p>The form asks how your condition affects your work and what support you think you need. A label on its own, "I have ADHD" or "I am waiting for an autism assessment", does not tell the case manager what to fund. For each difficulty, write three short parts:</p>
<ol>
<li><strong>The barrier</strong>: what is hard, in a real work task.</li>
<li><strong>The effect on your work</strong>: what happens because of it.</li>
<li><strong>The support that would help</strong>: what you are asking for, if you know. If you do not know, say so; exploring that is part of the process.</li>
</ol>
<p>Describe a harder day, not your best day. If you cope by working late, skipping breaks or spending the weekend recovering, write that down: the effort counts, not just the result. Say what you have already tried and why it has not been enough.</p>
<p><strong>Example wording (illustrative, use your own words):</strong></p>
<blockquote>
<p>Barrier: In meetings, I lose track of actions that are only spoken. I remember the discussion but not who agreed to do what.</p>
<p>Effect: I start the wrong task or miss follow-ups, then work late to catch up. This happens most weeks.</p>
<p>Support that would help: Written agendas before meetings and a note-taking tool or support to capture actions accurately.</p>
</blockquote>
<blockquote>
<p>Barrier: Background noise in the open-plan office pulls my attention away when I am writing reports.</p>
<p>Effect: A report that should take an hour takes most of the afternoon, and I make more mistakes when I rush to finish.</p>
<p>Support that would help: A quieter place to write, or equipment or software that reduces background noise, and planning software to break writing into steps.</p>
</blockquote>
<p>Notice what these examples do not do: they do not claim a diagnosis and they do not exaggerate. Each one names a task, an effect and a support.</p>
<h2>Example difficulties: ADHD, autism, or both</h2>
<p>These are examples of barriers people describe, not a checklist you must match. Pick the ones that are true for you, in your own words.</p>
<p><strong>ADHD examples:</strong> losing track of spoken actions in meetings; struggling to start tasks or keep track of time; prioritising when several requests arrive at once; losing the thread in long emails and reports; missing deadlines despite reminders, then working late to catch up.</p>
<p><strong>Autism examples:</strong> background noise, lighting or a busy office causing overload and exhaustion; unclear or indirect instructions leaving you unsure what is actually being asked; sudden changes to plans or routines disrupting the whole day; social demands in meetings and open-plan work draining the energy you need for the work itself.</p>
<p><strong>Both ADHD and autism together:</strong> difficulties from both lists can apply, and they can pull in opposite directions: needing routine and predictability, but also struggling to start or finish tasks inside that routine. Describe each barrier separately, with its own effect and support. You do not have to choose one label to describe your needs.</p>
<!--ws-cta-banner-->
<h2>Common mistakes that weaken an application</h2>
<ul>
<li><strong>Only naming the condition.</strong> "ADHD, need support" gives the case manager nothing to fund. Name the task and the effect.</li>
<li><strong>Describing your best day.</strong> If masking or overworking is how you cope, the cost of coping is part of the picture.</li>
<li><strong>Asking for standard equipment.</strong> Access to Work does not pay for standard equipment your job needs anyway, or for reasonable adjustments that are your employer''s responsibility under the Equality Act. Ask for support linked to your barrier.</li>
<li><strong>Buying first.</strong> Costs from before you applied are not covered. Apply, then wait for the decision.</li>
<li><strong>Waiting for diagnosis.</strong> The wait for assessment can be long. Access to Work does not require you to wait with it.</li>
</ul>
<p>Use Copy Access to Work answers in the Access to Work Builder, then paste your wording into your application and check it in your own words.</p>
<h2>If you are turned down or offered less than you asked for</h2>
<p>You can ask Access to Work to look at the decision again. Keep your application wording, any assessment report and the decision letter together. Your <a href="/blog/how-to-keep-an-evidence-diary">How to Keep an Evidence Diary for ADHD and Autism</a> can help you show how often a difficulty happens and what it affects. For advice on your own situation, contact the Access to Work helpline or a free advice service such as Scope or Citizens Advice.</p>
<h2>Frequently asked questions</h2>
<h3>Do I need a diagnosis to apply for Access to Work?</h3>
<p>No. GOV.UK says you do not need to be diagnosed with a condition to apply. You need a condition or disability that means you need support to do your job, and you describe how it affects your work.</p>
<h3>Can Access to Work pay for my assessment or diagnosis?</h3>
<p>No. Access to Work funds support at work, not diagnosis. It is there to help you in your job while you wait, not to shorten the wait itself.</p>
<h3>Will my employer be contacted?</h3>
<p>If you are employed, you give a workplace contact who can confirm you work there. GOV.UK says they will not be contacted without your permission.</p>
<h3>What can Access to Work pay for?</h3>
<p>Examples include specialist equipment and assistive software, support workers such as a job coach or note taker, and travel to work if using public transport is difficult for you (you may be asked for medical evidence). What you are offered depends on your needs and the assessment.</p>
<h3>How long does it take?</h3>
<p>Scope reported delays in processing applications in December 2026, so apply as early as you can. While you wait, ask your employer about adjustments you need now, and you do not have to wait for an Access to Work decision before starting that conversation.</p>
<h3>What should I write if I do not know what support I need?</h3>
<p>Describe the barrier and the effect clearly, and say you would like help working out what support would help. Knowing the exact product or service is not required to apply.</p>
<!--ws-cta-banner-->
<h2>Sources</h2>
<ul>
<li><a href="https://www.gov.uk/access-to-work/eligibility" target="_blank" rel="noopener noreferrer">Access to Work: eligibility, GOV.UK</a> (checked 20 December 2026)</li>
<li><a href="https://www.acas.org.uk/reasonable-adjustments" target="_blank" rel="noopener noreferrer">Reasonable adjustments at work, Acas</a> (checked 20 December 2026)</li>
<li><a href="https://www.scope.org.uk/advice-and-support/access-to-work-grant-scheme" target="_blank" rel="noopener noreferrer">Access to Work grant scheme, Scope</a> (checked 20 December 2026)</li>
</ul>
<p>This guide is general information, not legal or benefits advice. Rules can change, so check GOV.UK for the current position before you apply.</p>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,parent_id,title,language_code,meta_title,meta_description,canonical_url,featured_image,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000018','access-to-work-builder','tool',null,'Access to Work Builder','en-GB','Access to Work Builder | WaitSupport','Write your Access to Work answers in plain English. Free. No sign-up needed.','','','published','2026-12-20','00000000-0000-0000-0000-000000000018') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status,publish_date=excluded.publish_date,translation_group_id=excluded.translation_group_id;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000023','00000000-0000-0000-0000-000000000018','Hero Section',0) on conflict (id) do update set page_id=excluded.page_id,title=excluded.title,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000035','10000000-0000-0000-0000-000000000023','hero_heading','<h1>Access to Work Builder</h1>',0) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000036','10000000-0000-0000-0000-000000000023','hero_subtext','<p>Write how work affects you and what support would help. Free. No sign-up needed.</p>',1) on conflict (id) do update set section_id=excluded.section_id,name=excluded.name,value_html=excluded.value_html,sort_order=excluded.sort_order;
insert into pages (id,slug,type,title,language_code,meta_title,meta_description,status,publish_date,translation_group_id) values ('00000000-0000-0000-0000-000000000019','blog','foundational','Guides','en-GB','Guides | WaitSupport','Plain-English guides for while you wait for an autism or ADHD assessment.','published','2026-12-20','00000000-0000-0000-0000-000000000019') on conflict (id) do update set slug=excluded.slug,type=excluded.type,title=excluded.title,language_code='en-GB',meta_title=excluded.meta_title,meta_description=excluded.meta_description,status=excluded.status;
insert into sections (id,page_id,title,sort_order) values ('10000000-0000-0000-0000-000000000024','00000000-0000-0000-0000-000000000019','Hero Section',0) on conflict (id) do nothing;
insert into variables (id,section_id,name,value_html,sort_order) values ('20000000-0000-0000-0000-000000000037','10000000-0000-0000-0000-000000000024','eyebrow','<p>Guides</p>',0),('20000000-0000-0000-0000-000000000038','10000000-0000-0000-0000-000000000024','hero_heading','<h1>Guides for while you wait</h1>',1),('20000000-0000-0000-0000-000000000039','10000000-0000-0000-0000-000000000024','hero_intro','<p>Plain-English guides for while you wait for an autism or ADHD assessment. General information, not legal or medical advice.</p>',2) on conflict (id) do nothing;
