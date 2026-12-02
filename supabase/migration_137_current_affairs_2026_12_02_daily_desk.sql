-- ExamGrind verified daily current-affairs desk: 2 December 2026.
-- Coverage window: 1 December releases plus recoverable late 30 November Census material.

insert into public.current_affairs_briefs (
  slug, published_on, title, summary, why_it_matters, background,
  source_title, source_url, source_publisher, source_published_on,
  prelims_takeaways, quick_check, visual_data, status, reviewed_at
) values
(
$$2026-12-02-trai-qos-amendment-2026$$, $$2026-12-02$$,
$$TRAI tightens quality-of-service rules for access and broadband networks$$,
$$TRAI issued the 2026 amendment to its access and broadband quality-of-service regulations. Providers must now show technology-wise geospatial coverage maps using four coverage levels, and the rules prescribe at least 95% map accuracy with validation provisions.$$,
$$This is a useful regulator-and-digital-governance update: it links consumer protection to telecom regulation and distinguishes a binding regulation from the earlier consultation that preceded it.$$,
$$The amendment updates TRAI's consolidated 2024 QoS framework, which covers wireline and wireless access and broadband. It also introduces a parameter for monitoring congestion in 5G cells so that network slicing does not reduce service quality for ordinary users.$$,
$$TRAI releases The Standards of Quality of Service of Access and Broadband Service (Amendment) Regulations, 2026$$,
$$https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344201&lang=2&reg=48$$,
$$Telecom Regulatory Authority of India / Press Information Bureau$$, $$2026-12-01$$,
$$["TRAI is the telecom-sector regulator.","The amendment applies to wireline and wireless access and broadband services.","Coverage maps must show 2G, 3G, 4G and 5G availability by technology.","The regulations prescribe a minimum 95% accuracy for published coverage maps."]$$::jsonb,
$$[{"question":"Is the 2026 QoS amendment merely a consultation paper?","answer":"No. TRAI finalised and released regulations after its consultation process."}]$$::jsonb,
$${"title":"Telecom QoS rule pathway","steps":["TRAI sets service-quality standards.","Providers publish technology-wise coverage information.","Accuracy and validation requirements make maps accountable.","Consumers can compare availability and regulators can monitor compliance."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-trai-telecom-performance-q2-2026$$, $$2026-12-02$$,
$$TRAI publishes July-September 2026 telecom performance indicators$$,
$$TRAI released its Indian Telecom Services Performance Indicator Report for the quarter ending September 2026. Total internet subscribers reached 1,133.54 million, while average wireless data use rose to 29.38 GB per subscriber per month.$$,
$$Official regulator statistics are high-yield for questions on teledensity, broadband, adjusted gross revenue and the difference between subscriber counts and service-quality regulation.$$,
$$The report is compiled mainly from information supplied by service providers and covers telecom services as well as cable TV, DTH and radio-broadcasting indicators. It reported 1,367.93 million total telephone subscribers and an overall teledensity of 95.52% at the end of September.$$,
$$TRAI releases Indian Telecom Services Performance Indicator Report for July-September 2026$$,
$$https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2344420&lang=2&reg=48$$,
$$Telecom Regulatory Authority of India / Press Information Bureau$$, $$2026-12-01$$,
$$["The report covers the quarter ending 30 September 2026.","India had 1,133.54 million internet subscribers at quarter-end.","Average wireless data usage was 29.38 GB per subscriber per month.","Overall teledensity was 95.52%."]$$::jsonb,
$$[{"question":"Does teledensity mean the share of people using only mobile internet?","answer":"No. It measures telephone connections per 100 population; it is not the same as internet use."}]$$::jsonb,
$${"title":"Reading telecom indicators","steps":["Service providers submit sector information.","TRAI compiles subscriptions, usage and revenue indicators.","The report separates internet, telephone and wireless measures.","Indicators support regulatory monitoring and policy analysis."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-e-anudaan-2-portal$$, $$2026-12-02$$,
$$e-Anudaan 2.0 unifies grant-in-aid processes for four welfare schemes$$,
$$The Department of Social Justice and Empowerment introduced the revamped e-Anudaan 2.0 portal for grant-in-aid applications and management. The platform brings four welfare schemes together and reduces the listed forms from 283 to 182.$$,
$$The update illustrates digital public administration in the social sector, including PFMS-linked monitoring, grant delivery and the role of implementing organisations in welfare schemes.$$,
$$The portal is intended for NGOs, voluntary organisations and other implementing institutions. Its stated features include automated verification, video-based e-inspection and Public Financial Management System integration to strengthen monitoring and accountability.$$,
$$Revamped e-Anudaan Portal Simplifies Grant-in-Aid Processes$$,
$$https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344498&lang=1&reg=3$$,
$$Department of Social Justice and Empowerment / Press Information Bureau$$, $$2026-12-01$$,
$$["e-Anudaan 2.0 is a grant-in-aid management portal.","It brings four welfare schemes onto one digital platform.","The stated form count falls from 283 to 182.","The portal includes video-based e-inspection and PFMS integration."]$$::jsonb,
$$[{"question":"Does e-Anudaan 2.0 itself replace welfare schemes?","answer":"No. It is the digital application and management platform used for grant-in-aid delivery under schemes."}]$$::jsonb,
$${"title":"Digital grant-in-aid workflow","steps":["An implementing organisation applies online.","The platform simplifies documents and verification.","Inspection and financial-management tools support monitoring.","The department manages grants with a common digital record."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-critical-tech-atlas-2026$$, $$2026-12-02$$,
$$Principal Scientific Adviser releases Critical Tech Atlas 2026$$,
$$The Office of the Principal Scientific Adviser released the first Critical Tech Atlas 2026 at IISc Bengaluru. It maps India's research and inventive capability across 12 critical-technology domains and 31 sub-technologies using publication and patent data from 2003 to 2024.$$,
$$The atlas is a useful science-and-technology policy reference: it connects bibliometrics and patent data with capability mapping rather than treating publication counts as a measure of technology deployment.$$,
$$The Office of the Principal Scientific Adviser is part of the Union government's science-policy architecture. The release identifies the Atlas as a first edition and links it to a public PSA resource for the underlying document.$$,
$$Office of the Principal Scientific Adviser Releases First Edition of Critical Tech Atlas 2026$$,
$$https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344202&lang=1&reg=20$$,
$$Office of the Principal Scientific Adviser to the Government of India / Press Information Bureau$$, $$2026-12-01$$,
$$["CTA 2026 is the first edition of the Critical Tech Atlas.","It covers 12 critical-technology domains.","It identifies 31 sub-technologies.","Its evidence base uses publication and patent data from 2003-2024."]$$::jsonb,
$$[{"question":"Does the Atlas measure only patents?","answer":"No. Its stated evidence base combines publication and patent data."}]$$::jsonb,
$${"title":"Critical-technology capability mapping","steps":["Research and patent data are assembled.","The evidence is grouped into technology domains.","Capabilities and gaps can be compared across sub-technologies.","The atlas informs science and innovation policy discussion."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-hiv-mid-term-estimates-2026$$, $$2026-12-02$$,
$$India HIV Mid-Term Estimates 2026 track progress toward the 95-95-95 targets$$,
$$The Health Ministry released India HIV Mid-Term Estimates 2026 alongside World AIDS Day observances. It reported that India's position against the UNAIDS 95-95-95 targets was 94.3-91.5-96.4 and that adult HIV prevalence had fallen to 0.18% in 2026.$$,
$$This is relevant to public health, international health targets and disease surveillance. The three 95-95-95 figures test different steps in the treatment cascade and should not be collapsed into one prevalence measure.$$,
$$The release compares adult prevalence with 0.32% in 2010 and reports a 60.6% decline in new HIV infections and an 89.1% decline in AIDS-related deaths since 2010. It also connects prevention with TB and maternal-health work on triple elimination of mother-to-child transmission.$$,
$$India Advances Towards UNAIDS 95-95-95 Targets$$,
$$https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344250&lang=1&reg=48&v=7$$,
$$Ministry of Health and Family Welfare / Press Information Bureau$$, $$2026-12-01$$,
$$["UNAIDS uses the 95-95-95 treatment-target framework.","India's reported 2026 progress was 94.3-91.5-96.4.","Adult HIV prevalence was reported as 0.18% in 2026.","The release reports a 60.6% fall in new infections since 2010."]$$::jsonb,
$$[{"question":"Is adult HIV prevalence the same as achievement of the 95-95-95 targets?","answer":"No. Prevalence measures how common HIV is; the 95-95-95 framework tracks diagnosis, treatment and viral suppression."}]$$::jsonb,
$${"title":"HIV treatment cascade","steps":["People living with HIV are identified through diagnosis.","Diagnosed people receive antiretroviral treatment.","Treatment aims for viral suppression.","Programme indicators are assessed against UNAIDS targets."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-nlmc-mtnl-asset-monetisation$$, $$2026-12-02$$,
$$Cabinet-delegated mechanism clears MTNL asset monetisation proposals$$,
$$A Cabinet-delegated Alternative Mechanism approved monetisation proposals worth over Rs 1,162 crore for three MTNL properties in New Delhi. The National Land Monetization Corporation is facilitating the transactions.$$,
$$The decision makes asset monetisation concrete for exam preparation: it distinguishes sale or productive use of surplus public assets from privatisation of a public-sector enterprise.$$,
$$The three listed MTNL properties are at Hauz Khas, Vasant Vihar and Chanakyapuri. NLMC is a wholly owned Government of India enterprise under the Department of Public Enterprises in the Finance Ministry and works on surplus land and building assets of CPSEs and other government organisations.$$,
$$Cabinet-delegated Alternative Mechanism approves CPSE asset monetisation proposals$$,
$$https://www.pib.gov.in/PressReleasePage.aspx?PRID=2344230&lang=1&reg=6$$,
$$Ministry of Finance / Press Information Bureau$$, $$2026-12-01$$,
$$["The proposals concern three MTNL properties in New Delhi.","Their approved value is over Rs 1,162 crore.","NLMC facilitates monetisation of surplus public land and building assets.","NLMC is under the Department of Public Enterprises, Finance Ministry."]$$::jsonb,
$$[{"question":"Does asset monetisation necessarily mean privatisation of the CPSE?","answer":"No. It can involve unlocking value from specified surplus assets while remaining distinct from ownership change in the enterprise."}]$$::jsonb,
$${"title":"Public-asset monetisation chain","steps":["A surplus public asset is identified.","NLMC supports due diligence and transaction structuring.","The delegated mechanism approves the proposal.","The asset-transfer process is completed under the approved terms."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-census-2027-goa-population-enumeration$$, $$2026-12-02$$,
$$Census 2027 population enumeration begins in Goa$$,
$$Population Enumeration, Phase II of Census 2027, began in Goa on 1 December and is scheduled to run until 4 January 2027. A revisional round is scheduled for 5-9 January 2027.$$,
$$This recoverable late release is a direct update on Census operations, the Census Act, self-enumeration and the relationship between digital self-reporting and household enumeration.$$,
$$Enumerators and supervisors will collect information in assigned Enumeration Blocks. The release says the phase covers about 40 questions for each person, while households that used self-enumeration are asked to share their Self-Enumeration ID; information remains confidential under the Census Act, 1948.$$,
$$Census 2027: Population Enumeration to Begin in Goa from December 1, 2026$$,
$$https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2343853&lang=1&reg=1$$,
$$Office of the Registrar General and Census Commissioner, India / Press Information Bureau$$, $$2026-11-30$$,
$$["Population Enumeration is Phase II of Census 2027.","Goa's fieldwork window is 1 December 2026 to 4 January 2027.","The revisional round is 5-9 January 2027.","The release cites confidentiality under the Census Act, 1948."]$$::jsonb,
$$[{"question":"Does self-enumeration eliminate all household visits?","answer":"No. The release says enumerators and supervisors will visit households in their allocated Enumeration Blocks."}]$$::jsonb,
$${"title":"Population-enumeration process","steps":["A household may use the self-enumeration option.","Field staff visit assigned Enumeration Blocks.","Individual information is collected for the Census.","A revisional round follows the enumeration period."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-lok-sabha-women-representation-bills$$, $$2026-12-02$$,
$$Lok Sabha passes three Bills on women's representation and delimitation$$,
$$The Lok Sabha passed the Constitution (One Hundred and Thirty-Second Amendment) Bill, 2026, the Delimitation (Second) Bill, 2026 and the Union Territories Laws (Amendment) Second Bill, 2026 on 1 December. The official release described the measures as providing for at least 33% representation for women in the covered decision-making institutions.$$,
$$This is an important constitutional-process update. A Bill passed by one House is not yet an Act: students should separately track the remaining parliamentary and assent stages, and any constitutional-amendment requirements.$$,
$$The development combines constitutional amendment, delimitation and Union Territory law. It is a useful prompt to revise the distinction between ordinary legislation and constitutional-amendment procedure, as well as the purpose of delimitation in representation.$$,
$$Prime Minister hails passage of landmark Bills in Lok Sabha$$,
$$https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2344574&lang=2&reg=48$$,
$$Prime Minister's Office / Press Information Bureau$$, $$2026-12-01$$,
$$["The Lok Sabha passed three named Bills on 1 December 2026.","One is the Constitution (One Hundred and Thirty-Second Amendment) Bill, 2026.","Another is the Delimitation (Second) Bill, 2026.","Passage in the Lok Sabha does not by itself make a Bill an Act."]$$::jsonb,
$$[{"question":"Does a Bill become law immediately after Lok Sabha passage?","answer":"No. It must complete the applicable parliamentary process and receive presidential assent before becoming an Act."}]$$::jsonb,
$${"title":"From Bill to law","steps":["A Bill is considered and passed by a House.","It must complete the required process in Parliament.","Constitutional amendments have additional procedural requirements.","Presidential assent is needed before an Act is made."]}$$::jsonb, $$published$$, now()
),
(
$$2026-12-02-mrsam-resilience-innovation-centre$$, $$2026-12-02$$,
$$Resilience and Innovation Centre opens to support MRSAM maintenance ecosystem$$,
$$The Defence Ministry announced the virtual inauguration of Aerospace Services India's Resilience and Innovation Centre at Gurugram. The centre is intended to strengthen the maintenance, repair and overhaul ecosystem for the Medium Range Surface-to-Air Missile system.$$,
$$The development is relevant to defence-indigenisation and lifecycle support. It shows that operational capability depends not only on procuring a platform but also on the maintenance and technical-support ecosystem that sustains it.$$,
$$The official release places the facility within India-Israel defence cooperation and describes its focus as MRO support for MRSAM. MRO stands for maintenance, repair and overhaul; it is distinct from a new missile acquisition or a missile test.$$,
$$Raksha Rajya Mantri virtually inaugurates Resilience and Innovation Centre to strengthen MRO ecosystem for MRSAM$$,
$$https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2344427&lang=1&reg=3$$,
$$Ministry of Defence / Press Information Bureau$$, $$2026-12-01$$,
$$["The new centre is at Gurugram, Haryana.","It supports the MRO ecosystem for MRSAM.","MRO means maintenance, repair and overhaul.","The release links the centre with India-Israel defence cooperation."]$$::jsonb,
$$[{"question":"Was the announcement a new MRSAM missile test?","answer":"No. It concerned a maintenance, repair and overhaul support facility for the MRSAM ecosystem."}]$$::jsonb,
$${"title":"Defence-platform lifecycle support","steps":["A capability is inducted into service.","Specialist maintenance and repair support keeps it available.","MRO facilities build technical and supply-chain capacity.","Sustained readiness depends on both equipment and support systems."]}$$::jsonb, $$published$$, now()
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
$$2026-12-02-trai-qos-amendment-2026$$,
$$2026-12-02-trai-telecom-performance-q2-2026$$,
$$2026-12-02-e-anudaan-2-portal$$,
$$2026-12-02-critical-tech-atlas-2026$$,
$$2026-12-02-hiv-mid-term-estimates-2026$$,
$$2026-12-02-nlmc-mtnl-asset-monetisation$$,
$$2026-12-02-census-2027-goa-population-enumeration$$,
$$2026-12-02-lok-sabha-women-representation-bills$$,
$$2026-12-02-mrsam-resilience-innovation-centre$$
)
and exams.slug in ($$cuet$$, $$ssc-cgl$$, $$uppsc-ro-aro$$, $$up-secretariat-ro-aro$$)
on conflict (brief_id, exam_id) do nothing;
