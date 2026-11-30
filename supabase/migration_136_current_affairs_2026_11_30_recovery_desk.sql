-- ExamGrind verified current-affairs recovery desk: 30 November 2026.
-- Coverage window: substantive official releases indexed on 20-21 November.

insert into public.current_affairs_briefs (
  slug, published_on, title, summary, why_it_matters, background,
  source_title, source_url, source_publisher, source_published_on,
  prelims_takeaways, quick_check, visual_data, status, reviewed_at
) values
(
$$2026-11-30-indigenous-h5n1-bird-flu-vaccine$$, $$2026-11-30$$,
$$India dedicates its first indigenous H5N1 bird-flu vaccine$$,
$$The Ministry of Agriculture and Farmers Welfare announced the dedication of the country's first indigenous H5N1 bird-flu vaccine in Bhopal. The development concerns animal-health preparedness against avian influenza.$$,
$$It links livestock health, zoonotic-disease control and vaccine self-reliance. In prelims, distinguish animal vaccination from a human influenza immunisation programme.$$,
$$H5N1 is an influenza A virus subtype associated with highly pathogenic avian influenza. Veterinary vaccination is one element of disease control; surveillance, biosecurity, movement controls and reporting remain separate public-health and animal-husbandry tools.$$,
$$India Takes a Historic Leap Towards Self-Reliance: Country's First Indigenous H5N1 Bird Flu Vaccine$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339191$$,
$$Ministry of Agriculture & Farmers Welfare / Press Information Bureau$$, $$2026-11-20$$,
$$["The release calls this India's first indigenous H5N1 bird-flu vaccine.","H5N1 is an influenza A subtype associated with avian influenza.","The relevant policy domain is animal health and livestock disease control."]$$::jsonb,
$$[{"question":"Is the announced H5N1 vaccine described as a routine human influenza vaccine?","answer":"No. The release concerns a bird-flu vaccine and should be studied in the animal-health context."}]$$::jsonb,
$${"title":"Avian-influenza control layer","steps":["Surveillance identifies animal-disease risk.","Veterinary vaccination can add protection.","Biosecurity and reporting reduce spread."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-october-core-industries-index$$, $$2026-11-30$$,
$$October Core Industries index is released on the 2022-23 base$$,
$$The Ministry of Commerce and Industry released the provisional Index of Core Industries for October 2026 and the final index for September, using base year 2022-23.$$,
$$ICI is a recurring macroeconomic indicator and a useful test of how production data feed into industrial analysis. The release also reinforces the difference between provisional and final estimates.$$,
$$The Index of Core Industries tracks eight infrastructure sectors: coal, crude oil, natural gas, refinery products, fertilisers, steel, cement and electricity. It is compiled by the Office of the Economic Adviser and is used as an input to the Index of Industrial Production framework.$$,
$$Provisional Index of Core Industries for October 2026 and final index for September 2026 with base year 2022-23$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339126$$,
$$Ministry of Commerce & Industry / Press Information Bureau$$, $$2026-11-20$$,
$$["The ICI release uses base year 2022-23.","It covers eight core infrastructure sectors.","Coal and electricity are among the eight sectors.","October figures were provisional while September figures were final."]$$::jsonb,
$$[{"question":"Does the Core Industries index cover every item in the Index of Industrial Production?","answer":"No. It tracks a defined group of eight core infrastructure sectors and is distinct from the full IIP."}]$$::jsonb,
$${"title":"From core-sector output to industrial reading","steps":["Eight core sectors report output data.","The Office of the Economic Adviser compiles ICI.","Analysts use it as a leading industrial signal."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-meity-ppi-order-it-hardware$$, $$2026-11-30$$,
$$MeitY revises Make-in-India procurement rules for six IT-hardware products$$,
$$MeitY revised the Public Procurement (Preference to Make in India) Order, 2020 for six IT-hardware products to promote domestic manufacturing.$$,
$$This is a direct public-procurement and industrial-policy update. It is useful for understanding how a preference order differs from an import ban or a production-linked incentive.$$,
$$The Public Procurement (Preference to Make in India) framework uses government purchasing to support eligible domestic suppliers, subject to its notified definitions and conditions. It is administered through product-specific orders rather than a blanket rule for every good.$$,
$$MeitY Revises Public Procurement (Preference to Make in India) Order 2020 for Six IT Hardware Products$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339142$$,
$$Ministry of Electronics & IT / Press Information Bureau$$, $$2026-11-20$$,
$$["The underlying framework is the Public Procurement (Preference to Make in India) Order, 2020.","The revision concerns six IT-hardware products.","A procurement preference is not the same as an import prohibition."]$$::jsonb,
$$[{"question":"What policy lever is being revised: government procurement or a universal import ban?","answer":"Government procurement preference under the Make-in-India framework."}]$$::jsonb,
$${"title":"Procurement preference mechanism","steps":["Government specifies product and eligibility conditions.","Eligible domestic suppliers receive the notified preference.","Demand signals support domestic manufacturing capacity."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-cheetah-population-62$$, $$2026-11-30$$,
$$Four cubs lift India's reported cheetah population to 62$$,
$$The Ministry of Environment, Forest and Climate Change reported that a Botswana-born cheetah gave birth to four cubs in the wild, taking India's cheetah population to 62.$$,
$$The update is relevant to species reintroduction, metapopulation management and conservation monitoring. Students should not confuse an individual birth report with proof that all conservation risks have ended.$$,
$$Cheetahs were declared extinct in India in 1952. The current conservation effort involves translocation, habitat management, veterinary monitoring and attempts to establish a viable free-ranging population; population figures can change with births, deaths and transfers.$$,
$$Botswana-born Cheetah gives birth to four cubs in the wild; India's cheetah population rises to 62$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2338867$$,
$$Ministry of Environment, Forest and Climate Change / Press Information Bureau$$, $$2026-11-20$$,
$$["The release reports four cubs born in the wild.","It reports India's cheetah population as 62 at that point.","Cheetahs were declared extinct in India in 1952."]$$::jsonb,
$$[{"question":"Why can a cheetah population figure change after a release?","answer":"Births, deaths, transfers and verification updates can all change it; it is a monitoring figure, not a fixed statutory count."}]$$::jsonb,
$${"title":"Reintroduction to population monitoring","steps":["Animals are translocated and monitored.","Habitat and veterinary management support survival.","Births add to the monitored population."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-dsc-a21-delivered-navy$$, $$2026-11-30$$,
$$Diving Support Craft DSC A21 is delivered to the Indian Navy$$,
$$The Ministry of Defence announced delivery of DSC A21, Yard 326, under the Diving Support Craft project to the Indian Navy.$$,
$$This is a defence-capability item that tests naval support platforms rather than frontline combat-vessel categories. Such craft enable specialist underwater operations and maritime maintenance work.$$,
$$Diving Support Craft are designed to support diving operations, including deployment of diving teams and equipment. They should be distinguished from submarines, destroyers and amphibious vessels, whose primary operational roles are different.$$,
$$Delivery of DSC A21 (Yard 326) of Diving Support Craft Project to the Indian Navy$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339204$$,
$$Ministry of Defence / Press Information Bureau$$, $$2026-11-20$$,
$$["The delivered craft is DSC A21, Yard 326.","It belongs to the Diving Support Craft project.","It was delivered to the Indian Navy."]$$::jsonb,
$$[{"question":"Is a Diving Support Craft primarily classified as a submarine?","answer":"No. It is a surface support platform for specialist diving operations."}]$$::jsonb,
$${"title":"Diving-support capability","steps":["The Navy requires trained diving teams and equipment.","A support craft deploys and sustains the operation.","Underwater work can support maintenance, rescue and other tasks."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-swachh-shauchalay-garimamay-bhavishya$$, $$2026-11-30$$,
$$Jal Shakti launches the Swachh Shauchalay–Garimamay Bhavishya campaign$$,
$$The Ministry of Jal Shakti launched the Swachh Shauchalay–Garimamay Bhavishya campaign on World Toilet Day 2026, placing sanitation, toilet use and dignity in the national-policy conversation.$$,
$$It offers a direct link to Swachh Bharat Mission, behaviour change and the human-development dimensions of sanitation. A campaign launch should be read as a mobilisation measure, not as a new constitutional entitlement.$$,
$$Sanitation policy combines household and community infrastructure with safe use, maintenance, waste management and behaviour change. World Toilet Day is observed annually on 19 November under the UN system.$$,
$$Ministry of Jal Shakti launches Swachh Shauchalay – Garimamay Bhavishya campaign on World Toilet Day 2026$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2338851$$,
$$Ministry of Jal Shakti / Press Information Bureau$$, $$2026-11-20$$,
$$["The campaign was launched by the Ministry of Jal Shakti.","It was linked to World Toilet Day 2026.","World Toilet Day is observed on 19 November."]$$::jsonb,
$$[{"question":"What is the static-policy link for a sanitation mobilisation campaign?","answer":"Swachh Bharat Mission, behaviour change, toilet use and sanitation-service sustainability."}]$$::jsonb,
$${"title":"Sanitation and dignity","steps":["Toilet access creates basic sanitation infrastructure.","Safe use and maintenance determine outcomes.","Behaviour change supports public-health and dignity gains."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-insa-un-sti-group-appointment$$, $$2026-11-30$$,
$$INSA president is appointed to the UN's 10-Member Group on STI for the SDGs$$,
$$The Ministry of Science and Technology reported the appointment of INSA President Professor Shekhar C. Mande to the United Nations 10-Member Group on Science, Technology and Innovation for the Sustainable Development Goals.$$,
$$This connects Indian scientific institutions with the UN's SDG technology mechanism. It is useful for questions on the role of expert groups versus intergovernmental bodies.$$,
$$INSA is the Indian National Science Academy. The UN's Science, Technology and Innovation Forum supports follow-up and review of the 2030 Agenda; expert advice is not the same thing as binding law made by the General Assembly or Security Council.$$,
$$INSA President appointed to UN's 10-Member Group on Science, Technology and Innovation for Sustainable Development Goals$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339167$$,
$$Ministry of Science & Technology / Press Information Bureau$$, $$2026-11-20$$,
$$["INSA stands for Indian National Science Academy.","The appointment is to the UN's 10-Member Group on STI for the SDGs.","The reference framework is the Sustainable Development Goals."]$$::jsonb,
$$[{"question":"Does a UN expert group itself make binding international law?","answer":"No. It provides expertise and support; binding legal outcomes require the appropriate intergovernmental process."}]$$::jsonb,
$${"title":"Science advice in the SDG system","steps":["SDG implementation raises science and technology questions.","Experts provide specialised advice.","UN follow-up forums use that input in policy discussion."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-magnetisation-quantum-information-research$$, $$2026-11-30$$,
$$New magnetisation research points to quantum-information applications$$,
$$The Ministry of Science and Technology highlighted research on a new way to shape magnetisation, with potential relevance to storing quantum information.$$,
$$The item is useful for linking basic condensed-matter research with quantum technologies. The correct exam takeaway is the research direction, not a claim that a deployable quantum computer has been launched.$$,
$$Magnetisation describes the net magnetic moment of a material. Controlling magnetic states is important in data storage and spintronics; quantum-information research seeks physical systems that can represent and preserve quantum states under carefully controlled conditions.$$,
$$A new recipe to shape magnetisation that could open new doors to storing quantum information$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339007$$,
$$Ministry of Science & Technology / Press Information Bureau$$, $$2026-11-20$$,
$$["The research concerns shaping magnetisation.","Its stated potential application is quantum-information storage.","Magnetisation relates to the net magnetic moment of a material."]$$::jsonb,
$$[{"question":"Does a report of promising magnetisation research mean a commercial quantum computer is already available?","answer":"No. It identifies a research direction and potential application, not commercial deployment."}]$$::jsonb,
$${"title":"Magnetisation to quantum information","steps":["Material properties determine magnetic states.","Researchers seek controllable magnetisation patterns.","Such control may support future quantum-information storage."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-hpv-vaccine-dose-milestone$$, $$2026-11-30$$,
$$India reports one crore HPV vaccine doses administered in under nine months$$,
$$The Ministry of Health and Family Welfare reported that one crore HPV vaccine doses had been administered in less than nine months, framing the milestone as progress in cervical-cancer prevention.$$,
$$This is relevant to preventive health, immunisation and cancer control. The figure is a dose count; students should not automatically treat it as the number of fully immunised persons.$$,
$$Human papillomavirus includes types associated with cervical cancer. Vaccination is a preventive intervention and works alongside screening, diagnosis and treatment; dosage schedules and eligibility are determined by the applicable programme guidance.$$,
$$India Crosses Historic Milestone of 1 Crore HPV Vaccine Doses Administered in Less Than Nine Months$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339423$$,
$$Ministry of Health and Family Welfare / Press Information Bureau$$, $$2026-11-21$$,
$$["The release reports one crore HPV vaccine doses.","The stated period is less than nine months.","HPV vaccination is linked to cervical-cancer prevention."]$$::jsonb,
$$[{"question":"Does one crore administered doses necessarily equal one crore fully vaccinated individuals?","answer":"No. A dose total and a count of people completing the applicable schedule are different measures."}]$$::jsonb,
$${"title":"Cervical-cancer prevention chain","steps":["HPV infection is a preventable risk factor.","Vaccination reduces risk from covered HPV types.","Screening and treatment remain part of cancer control."]}$$::jsonb, $$published$$, now()
),
(
$$2026-11-30-ncg-vishwas-launch$$, $$2026-11-30$$,
$$National Cancer Grid launches NCG VISHWAS with an ABHA-record link$$,
$$The Health Ministry reported the launch of NCG VISHWAS at the National Cancer Grid Annual Meeting 2026 and highlighted the need to link screening records with Ayushman Bharat Health Account identifiers for continuity of cancer care.$$,
$$This is an important digital-health and cancer-care update. It tests the use of ABHA as a health-record identifier rather than as a hospital, insurance policy or clinical diagnosis.$$,
$$The National Cancer Grid is a network intended to improve standards of cancer care, research and training. ABHA is a key component of the Ayushman Bharat Digital Mission, designed to support consent-based access to longitudinal digital health records.$$,
$$Health Secretary launches NCG VISHWAS at National Cancer Grid Annual Meeting 2026$$,
$$https://www.pib.gov.in/PressReleaseDetail.aspx?PRID=2339488$$,
$$Ministry of Health and Family Welfare / Press Information Bureau$$, $$2026-11-21$$,
$$["NCG VISHWAS was launched at the National Cancer Grid Annual Meeting 2026.","The release highlights linking screening records with ABHA.","ABHA is part of the Ayushman Bharat Digital Mission."]$$::jsonb,
$$[{"question":"What is ABHA's role in this update?","answer":"It is the digital-health-account identifier referenced for linking screening records and supporting continuity of care."}]$$::jsonb,
$${"title":"Digital continuity in cancer care","steps":["Screening creates health information.","ABHA can link authorised digital records.","Care teams can use longitudinal information for continuity."]}$$::jsonb, $$published$$, now()
)
on conflict (slug) do update set
  title = excluded.title, summary = excluded.summary, why_it_matters = excluded.why_it_matters,
  background = excluded.background, source_title = excluded.source_title, source_url = excluded.source_url,
  source_publisher = excluded.source_publisher, source_published_on = excluded.source_published_on,
  prelims_takeaways = excluded.prelims_takeaways, quick_check = excluded.quick_check,
  visual_data = excluded.visual_data, status = excluded.status, reviewed_at = now(), updated_at = now();

insert into public.current_affairs_exam_tags (brief_id, exam_id)
select briefs.id, exams.id from public.current_affairs_briefs briefs cross join public.exams exams
where briefs.slug in (
$$2026-11-30-indigenous-h5n1-bird-flu-vaccine$$,
$$2026-11-30-october-core-industries-index$$,
$$2026-11-30-meity-ppi-order-it-hardware$$,
$$2026-11-30-cheetah-population-62$$,
$$2026-11-30-dsc-a21-delivered-navy$$,
$$2026-11-30-swachh-shauchalay-garimamay-bhavishya$$,
$$2026-11-30-insa-un-sti-group-appointment$$,
$$2026-11-30-magnetisation-quantum-information-research$$,
$$2026-11-30-hpv-vaccine-dose-milestone$$,
$$2026-11-30-ncg-vishwas-launch$$
)
and exams.slug in ($$cuet$$, $$ssc-cgl$$, $$uppsc-ro-aro$$, $$up-secretariat-ro-aro$$)
on conflict (brief_id, exam_id) do nothing;
