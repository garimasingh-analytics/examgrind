import { readFile } from "fs/promises";
import path from "path";

type CurrentAffairsBrief = {
  slug: string;
  published_on: string;
  title: string;
  summary: string;
  why_it_matters: string;
  background: string;
  source_title: string;
  source_url: string;
  source_publisher: string;
  source_published_on: string;
  prelims_takeaways: string[];
  quick_check: Array<{ question: string; answer: string }>;
  visual_data: { title: string; steps: string[] };
  status: "published";
  reviewed_at: string;
};

type CurrentAffairsSourceSeed = {
  slug: string;
  name: string;
  publisher: string;
  source_url: string;
  source_type: "portal" | "magazine";
  cadence: "monthly" | "as_published";
  editorial_focus: string;
  is_active: true;
};

const sourceRegistryExpansion: CurrentAffairsSourceSeed[] = [
  { slug: "yojana", name: "Yojana", publisher: "Publications Division, Ministry of Information and Broadcasting", source_url: "https://www.publicationsdivision.nic.in/journals/index.php?route=page%2Fyojana", source_type: "magazine", cadence: "monthly", editorial_focus: "Monthly policy and development context. Use a newly available issue as reference material; do not present it as a daily news feed.", is_active: true },
  { slug: "kurukshetra", name: "Kurukshetra", publisher: "Publications Division, Ministry of Information and Broadcasting", source_url: "https://www.publicationsdivision.nic.in/journals/index.php?cid=4&lang=English&route=page%2Fajkalarchives&year=2023", source_type: "magazine", cadence: "monthly", editorial_focus: "Monthly rural-development and agriculture context. Use a newly available issue as reference material; do not present it as a daily news feed.", is_active: true },
  { slug: "supreme-court-updates", name: "All updates and press releases", publisher: "Supreme Court of India", source_url: "https://www.sci.gov.in/all-updates/", source_type: "portal", cadence: "as_published", editorial_focus: "Constitutional law, judicial administration, legal aid, e-Courts and major institutional developments. Exclude routine listing notices.", is_active: true },
  { slug: "lok-sabha-digital-sansad", name: "Lok Sabha updates", publisher: "Parliament of India", source_url: "https://sansad.in/ls", source_type: "portal", cadence: "as_published", editorial_focus: "Legislation, parliamentary procedure, committees, questions and institutional updates. Verify enactments against the authoritative bill or gazette record.", is_active: true },
  { slug: "rajya-sabha-digital-sansad", name: "Rajya Sabha updates", publisher: "Parliament of India", source_url: "https://sansad.in/rs", source_type: "portal", cadence: "as_published", editorial_focus: "Legislation, parliamentary procedure, committees, questions and institutional updates. Verify enactments against the authoritative bill or gazette record.", is_active: true },
  { slug: "eci", name: "Election Commission updates", publisher: "Election Commission of India", source_url: "https://www.eci.gov.in/", source_type: "portal", cadence: "as_published", editorial_focus: "Election law, voter services, electoral technology and official directions. Exclude routine election-event notices unless they establish a wider exam-relevant development.", is_active: true },
  { slug: "sebi-press-releases", name: "Press releases", publisher: "Securities and Exchange Board of India", source_url: "https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=6&ssid=23", source_type: "portal", cadence: "as_published", editorial_focus: "Capital markets, investor protection, market infrastructure and securities regulation.", is_active: true },
  { slug: "cci-press-releases", name: "Antitrust press releases", publisher: "Competition Commission of India", source_url: "https://www.cci.gov.in/antitrust/press-release", source_type: "portal", cadence: "as_published", editorial_focus: "Competition law, combinations, market conduct and institutional enforcement. Link the published decision when an order is central to the brief.", is_active: true },
  { slug: "ifsca-news", name: "News and updates", publisher: "International Financial Services Centres Authority", source_url: "https://ifsca.gov.in/Home/NewSection", source_type: "portal", cadence: "as_published", editorial_focus: "International Financial Services Centre regulation, financial-market development and related innovation.", is_active: true },
  { slug: "niti-aayog", name: "News and publications", publisher: "NITI Aayog", source_url: "https://www.niti.gov.in/", source_type: "portal", cadence: "as_published", editorial_focus: "Policy reports, cooperative federalism, SDGs, innovation and evaluation. Prefer the underlying report or release over a headline.", is_active: true },
  { slug: "ndma", name: "National Disaster Management Authority updates", publisher: "National Disaster Management Authority", source_url: "https://ndma.gov.in/", source_type: "portal", cadence: "as_published", editorial_focus: "Disaster-risk reduction, preparedness, early warning, guidelines and response institutions.", is_active: true },
  { slug: "mospi", name: "Ministry updates and statistical releases", publisher: "Ministry of Statistics and Programme Implementation", source_url: "https://www.mospi.gov.in/", source_type: "portal", cadence: "as_published", editorial_focus: "Official statistics, surveys, indices, programme implementation and data-methodology changes.", is_active: true },
  { slug: "state-government-portals", name: "States and Union Territories directory", publisher: "National Portal of India", source_url: "https://www.india.gov.in/my-government/states-uts", source_type: "portal", cadence: "as_published", editorial_focus: "Route to relevant State and Union Territory authorities. Publish only where the original state government release or order is accessible and has national or syllabus value.", is_active: true },
];

export function currentAffairsSourceRegistryExpansion() {
  return sourceRegistryExpansion;
}

const editorialMigrationFiles = [
  // Prioritise the two newly completed desks for the next protected publish.
  "migration_100_current_affairs_2026_09_11_daily_desk.sql",
  "migration_102_current_affairs_2026_09_11_expansion.sql",
  "migration_101_current_affairs_2026_09_12_daily_desk.sql",
  "migration_103_current_affairs_2026_09_13_daily_desk.sql",
  "migration_106_current_affairs_2026_09_14_daily_desk.sql",
  "migration_107_current_affairs_2026_09_15_daily_desk.sql",
  "migration_105_current_affairs_2026_09_16_daily_desk.sql",
  "migration_106_current_affairs_2026_09_17_daily_desk.sql",
  "migration_108_current_affairs_2026_09_18_daily_desk.sql",
  "migration_109_current_affairs_2026_09_19_daily_desk.sql",
  "migration_110_current_affairs_2026_09_20_daily_desk.sql",
  "migration_111_current_affairs_2026_09_21_daily_desk.sql",
  "migration_112_current_affairs_2026_09_22_daily_desk.sql",
  "migration_113_current_affairs_2026_09_23_daily_desk.sql",
  "migration_114_current_affairs_2026_09_24_daily_desk.sql",
  "migration_115_current_affairs_2026_09_25_daily_desk.sql",
  "migration_116_current_affairs_2026_09_26_daily_desk.sql",
  // Then make the previously reviewed archive available to the same production path.
  "migration_099_current_affairs_2026_09_10_daily_desk.sql",
  "migration_104_current_affairs_2026_09_10_expansion.sql",
  "migration_098_current_affairs_2026_09_09_daily_desk.sql",
  "migration_093_current_affairs_2026_09_08_daily_desk.sql",
  "migration_089_current_affairs_2026_09_07_recovered_desk.sql",
  "migration_088_current_affairs_2026_09_06_daily_desk.sql",
  "migration_085_current_affairs_2026_09_05_morning_desk.sql",
  "migration_082_current_affairs_2026_09_04_non_pib_briefs.sql",
  "migration_083_current_affairs_2026_09_04_breadth_desk.sql",
  "migration_078_current_affairs_2026_09_03_morning_digest.sql",
  "migration_073_current_affairs_2026_09_02_editorial_batch.sql",
  "migration_074_current_affairs_2026_09_01_editorial_batch.sql",
  "migration_075_current_affairs_2026_08_31_editorial_batch.sql",
  "migration_077_current_affairs_2026_08_30_editorial_expansion.sql",
  "migration_079_current_affairs_2026_08_29_editorial_batch.sql",
  "migration_080_current_affairs_2026_08_28_editorial_batch.sql",
  "migration_081_current_affairs_2026_08_27_editorial_batch.sql",
  "migration_107_current_affairs_2026_09_27_daily_desk.sql",
  "migration_108_current_affairs_2026_09_28_daily_desk.sql",
  "migration_109_current_affairs_2026_09_29_daily_desk.sql",
  "migration_110_current_affairs_2026_09_30_daily_desk.sql",
  "migration_112_current_affairs_2026_10_04_daily_desk.sql",
  "migration_113_current_affairs_2026_10_07_daily_desk.sql",
  "migration_114_current_affairs_2026_10_08_daily_desk.sql",
  "migration_115_current_affairs_2026_10_09_daily_desk.sql",
  "migration_116_current_affairs_2026_10_10_daily_desk.sql",
  "migration_117_current_affairs_2026_10_11_daily_desk.sql",
  "migration_118_current_affairs_2026_10_12_daily_desk.sql",
  "migration_119_current_affairs_2026_10_16_daily_desk.sql",
  "migration_120_current_affairs_2026_10_18_daily_desk.sql",
  "migration_121_current_affairs_2026_10_20_daily_desk.sql",
  "migration_122_current_affairs_2026_10_27_daily_desk.sql",
  "migration_123_current_affairs_2026_10_28_daily_desk.sql",
  "migration_124_current_affairs_2026_10_29_daily_desk.sql",
  "migration_125_current_affairs_2026_10_30_daily_desk.sql",
  "migration_126_current_affairs_2026_10_31_daily_desk.sql",
  "migration_127_current_affairs_2026_11_01_daily_desk.sql",
  "migration_128_current_affairs_2026_11_02_daily_desk.sql",
  "migration_129_current_affairs_2026_11_05_daily_desk.sql",
  "migration_130_current_affairs_2026_11_06_daily_desk.sql",
  "migration_131_current_affairs_2026_11_07_daily_desk.sql",
  "migration_132_current_affairs_2026_11_09_daily_desk.sql",
  "migration_133_current_affairs_2026_11_10_daily_desk.sql",
  "migration_134_current_affairs_2026_11_11_daily_desk.sql",
  "migration_135_current_affairs_2026_11_12_daily_desk.sql",
  "migration_136_current_affairs_2026_11_30_recovery_desk.sql",
  "migration_137_current_affairs_2026_12_02_daily_desk.sql",
  "migration_138_current_affairs_2026_12_04_daily_desk.sql",
  "migration_139_current_affairs_2026_12_05_daily_desk.sql",
  "migration_140_current_affairs_2026_12_14_recovery_desk.sql",
  "migration_141_current_affairs_2026_12_15_daily_desk.sql",
];

export function currentAffairsRunAudit(runDate: string) {
  if (runDate === "2026-12-15") {
    return {
      candidateCount: 42,
      publishedCount: 10,
      notes: "Reviewed fresh 14 December and recoverable 11-13 December material following the prior recovery desk, using the PIB all-release index plus RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme and State/UT discovery checks. Every published item was verified at its competent primary official release. Published November WPI (with Output PPI and trial Input PPI), November CPI, e-DRT 2.0, TRAI’s first Digital Connectivity Rating certificates, messaging-app SIM-binding implementation, the NABARD-AIIB climate-mitigation facility, EU-member-state support for specified Alang facilities, Dholavira’s UN Tourism recognition, the seventh National Water Awards and the National Energy Conservation Awards. Excluded speeches, invitations, greetings, recruitment, local visits, routine market and liquidity operations, individual enforcement/seizure actions, one-off health cases, quizzes, prospective events, duplicate India-Canada CEPA material, draft-only consultation items, standard award ceremony coverage without a durable institutional hook, and weakly exam-relevant releases. The Alang item is accurately framed as member-state backing for inclusion, not blanket or completed EU approval; the SIM-binding item as a provider direction effective 1 January 2027. Yojana and Kurukshetra were checked only as monthly context and were not used as daily feeds; no unauthorised images were used.",
    };
  }

  if (runDate === "2026-12-14") {
    return {
      candidateCount: 31,
      publishedCount: 10,
      notes: "Recovery desk after the 5 December run. The protected run checks all 19 active registry endpoints: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; State/UT authorities; and Yojana/Kurukshetra as monthly context only. Editorial discovery reviewed official releases from 6-13 December, with a 14 December late-release check, and published only developments verified at their competent primary release: India’s BBNJ ratification, the Heritage PPP policy, the India-US Energy Security Partnership, the National Core Repository Programme, RBI’s Q-SAFE report, RBI’s RAAI guidance, RBI’s rural co-operative-bank concentration norms, the Constitution (107th Amendment) Act, conclusion of India-Canada CEPA negotiations, and the National Military Drone Technology Hub. Excluded speeches, greetings, ceremonial inaugurations without a durable policy outcome, prospective events, routine auctions and market operations, individual enforcement or licensing cases, administrative notices, duplicate poverty-celebration releases, draft consultations, and weakly exam-relevant material. Q-SAFE is clearly labelled as a report opened for feedback, and the CEPA as negotiated rather than signed or in force. Yojana and Kurukshetra were not used as daily news feeds; no unauthorised images were used.",
    };
  }

  if (runDate === "2026-12-05") {
    return {
      candidateCount: 54,
      publishedCount: 10,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and Yojana/Kurukshetra as monthly context only. Reviewed 4 December releases and recoverable late material since the previous run, using public current-affairs listings only to surface candidates and verifying every selected brief at its linked official primary release. Published BARC's seven mutation-bred crop varieties, India Post Global Express, India's henna ICH inscription, NBA's AYUSH-sector ABS disbursement, PAI 3.0, the Skill Instructor Registry, Senior Citizens Welfare Portal integration with SAMAVESH, four climate-resilient wheat varieties, IIT Roorkee's six-component seismic measurements and Exam Prep Karo. Excluded speeches, greetings, awards, workshops, recruitment and admission notices, one-off enforcement and combination orders, individual case updates, future-only events, duplicated programme reporting, public-relations material, consultations without a final action and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-12-04") {
    return {
      candidateCount: 49,
      publishedCount: 10,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and Yojana/Kurukshetra as monthly context only. Reviewed new and late 2-3 December releases, using public current-affairs listings only to surface leads and verifying every selected item against its original official release. Published BIRAC's first RDI Fund cohort, the Self-Propelled Mine Buriers contract, the fifth India-Tanzania JDCC, CATCH 2.0, TRAI's October subscription data, the Culture Ministry-Spotify MoU, Samajik Sahayak on SAMAVESH, Digital Life Certificate Campaign 5, the reconstituted Medical and Wellness Tourism Promotion Board and the monthly Nasha Mukti Sankalp Diwas. Excluded speeches, greetings, awards, personal stories, workshops, consultations without a final action, appointments, individual enforcement or seizure cases, future-only visits and events, duplicate parliamentary coverage, routine campaign reporting and low-syllabus-value releases. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-12-02") {
    return {
      candidateCount: 46,
      publishedCount: 9,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and Yojana/Kurukshetra as monthly context only. Reviewed 1 December releases and recoverable late 30 November Census material; public current-affairs listings were used only to surface candidates, and every selected item was verified at its original official release. Published TRAI's access-and-broadband QoS amendment, TRAI's July-September performance report, e-Anudaan 2.0, the Critical Tech Atlas 2026, India HIV Mid-Term Estimates 2026, the Cabinet-delegated MTNL asset-monetisation approval, Census 2027 population enumeration in Goa, Lok Sabha passage of the three representation/delimitation Bills, and the MRSAM MRO resilience centre. Excluded greetings, speeches and debate-only releases, foundation-day and observance material, consultations not yet finalised, routine quizzes and campaign participation reports, local visits, prospective events, routine RBI liquidity operations, individual enforcement or recovery cases, recruitment, tenders, duplicates and releases without a durable policy, regulatory, institutional, statistical, scientific, defence or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-30") {
    return {
      candidateCount: 103,
      publishedCount: 10,
      notes: "Recovery desk for substantive official releases identified in the 20-21 November window after the previous 12 November run. Reviewed PIB's official all-release index across the Ministry, PMO, regulator and institution categories, then opened the original competent release for each selected brief. Published the indigenous H5N1 vaccine, October Core Industries release, MeitY's revised Make-in-India procurement order, new cheetah cubs and population milestone, delivery of DSC A21, the Swachh Shauchalay campaign, an INSA appointment to the UN STI group, magnetisation research, the HPV-dose milestone, and NCG VISHWAS. Excluded speeches, convocation and ceremonial material, future-event notices, local functions, enforcement/seizure reports, festival coverage, routine workshops, event participation, and unfinalised negotiations. This audit records the verified recovery subset; remaining late-window discovery must continue on the next run. Yojana and Kurukshetra were not used as daily feeds.",
    };
  }

  if (runDate === "2026-11-12") {
    return {
      candidateCount: 52,
      publishedCount: 10,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 11 November releases and recoverable late 10 November regulator material, using public current-affairs listings only to widen discovery and verifying every published development at its competent original source. Published continuation of Stand-Up India and CGFMU, Rabi NBS rates, the Aqua Line extension, the Yuge Yugeen Bharat Museum, DGFT's battery-black-mass export prohibition, the BIMSTEC Health Ministers' Joint Ministerial Statement, India's rationalised visa framework, RBI's Domestic Money Transfer Directions and SEBI's FATCA/CRS reporting circular. Excluded speeches, greetings, Special Campaign reports, personal-beneficiary stories, individual seizures or enforcement cases, routine market operations, future-only events, consultations not yet finalised, local functions, duplicates, and notices without a durable policy, regulatory, institutional, statistical, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-11") {
    return {
      candidateCount: 47,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 10 November releases plus recoverable late 9 November regulator material, using public current-affairs listings only to widen discovery and verifying every selected development at its competent original source. Published the July-September PLFS bulletin, the extended PLI scheme for medical devices, the third coal/lignite-gasification application round, Delhi's Yamuna recreational cruise, new-AIIMS OPD utilisation, the BRIC-Centre for Process Innovation letter of intent, India's 100th chess Grandmaster, and DGTR's suo-motu aluminium-extrusion anti-dumping investigation. Excluded speeches and position statements without an adopted outcome, greetings, Special Campaign reports, personal-beneficiary stories, routine market/auction operations, individual seizures and enforcement actions, repeated programme updates, future-only events, low-value local activities, and notices without a durable policy, regulatory, institutional, statistical, scientific, sporting or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-10") {
    return {
      candidateCount: 31,
      publishedCount: 2,
      notes: "Exceptional two-item recovery desk for the 9 November official-release window. Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened discovery through public current-affairs listings, then verified every published item against its original competent official source. Published TRAI's IP-port charging amendment and the completed Bomdila Buddha-relics enshrinement and exposition. Excluded the NPPA revised-MRP implementation because the underlying trade-margin measure was already covered in the 9 November desk; a prospective Yamuna cruise launch; prospective exercises and parades; Special Campaign reporting; speeches, visits and greetings; routine auctions and money-market operations; local drive-test reports; fair-sales reporting; and background or observance material without a new durable development. No further substantive, non-duplicate official item met the standard after the full sweep. Shortfall from the eight-item target: 6; this exception preserves the primary-source-only, no-filler rule. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-09") {
    return {
      candidateCount: 12,
      publishedCount: 3,
      notes: "Exceptional three-item desk for the 7-8 November Diwali-weekend window. Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened discovery through public current-affairs listings, then verified every published item at its original official source. Published India-EU completion of Horizon Europe association negotiations, NPPA's 137 anti-cancer-drug trade-margin rationalisation, and the E20 IS 17021 quality-monitoring results. Excluded Diwali greetings, speeches, visits and reviews without a new institutional outcome, Special Campaign reporting, staff-only workshops, an industrial-sector backgrounder without a new policy decision, and prospective/event-only notices. No additional substantive official release from the covered window met the desk standard after the complete sweep. Shortfall from the eight-item target: 5; this exception preserves the primary-source-only, no-filler rule. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-07") {
    return {
      candidateCount: 71,
      publishedCount: 10,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 6 November releases and recoverable late 5 November material, using public current-affairs listings only to broaden discovery and verifying every selected item at its original competent official source. Published Semicon 2.0 portal and ECMS approvals, Telangana's Amended BharatNet agreement, TRAI's digital interconnect-register amendment, the OMSS(D) rice target revision, NHAI's MLFF toll-plaza guidelines, SEBI settlement-regulation commencement, the maiden BIMSTEC maritime-security exercise, India-Myanmar HADR Exercise Rahat Mitra, Amini's delivery, and the Startup India-I-STEM API integration. Excluded speeches, greetings, Special Campaign reporting, appointments, awards, recruitment and exam-result notices, local workshops, event-only visits, individual enforcement/recovery matters, routine market operations, prospective-only announcements, duplicate 5 November coverage, and releases without a durable policy, regulatory, institutional, statistical, scientific, defence or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-06") {
    return {
      candidateCount: 67,
      publishedCount: 9,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 5 November releases and recoverable late 4 November regulator material, using public current-affairs listings only to broaden discovery and verifying every selected item at its original official source. Published the ninth critical-mineral and third exploration-licence auctions, TRAI’s satellite-network authorisation recommendations, the Pralay user-evaluation flight test, advance regular tax devolution, the VB–G RAM G fodder-convergence advisory, the UBC 63 double-cluster study, the MSME–TRIFED PM Vishwakarma market-access MoU, SEBI’s IGP working group, and SEBI’s mutual-fund cash-market net-settlement framework. Excluded speeches, greetings, ceremonial and foundation-day notices, Special Campaign reporting, recruitment and exam-result notices, routine quality-drive reports, local workshops, future-only events, single-project construction updates, individual enforcement/recovery cases, routine market notices, and releases without a durable policy, regulatory, institutional, statistical, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-05") {
    return {
      candidateCount: 64,
      publishedCount: 8,
      notes: "Recovery desk for the 3-4 November window. Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened discovery through current-affairs listings, then verified every published development at its original competent official release. Published the FTSC continuation, VISTAR statistical-system scheme, critical-mineral-processing capex support, grid-scale storage VGF, Agniveer absorption pathway, TRAI interconnection amendment, ASI 2024-25 publications, and the NITI Aayog-GIZ road-freight-decarbonisation agreement. Excluded speeches, greetings, foundation days, workshops, recruitment/results notices, local outreach, proposed-but-not-notified health-rule changes, individual combination approvals, individual enforcement matters, routine freight results, future-only events, duplicate November 1-2 material, and releases without a durable policy, regulatory, institutional, statistical, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-02") {
    return {
      candidateCount: 58,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 1 November releases and recovered qualifying late 30 October regulator releases not included in the prior desk; every published item was checked against its original official record. Published Digi Yatra international trials, August coal-import data, the 29th Chief of Air Staff and VAYU theme, CISF's functional-sector structure, the Bengaluru-Mumbai Vande Bharat Sleeper service, Coal India's October production and supply records, RBI's September services-trade data, and SEBI's FPI KYC-review circular. Excluded greetings, speeches, ceremonial and foundation-day observances, prospective events, local construction inaugurations, routine appointments, tenders, recruitment and training notices, routine auctions and money-market operations, individual enforcement matters, duplicate NVS-03 material, and notices without a durable policy, regulatory, institutional, statistical, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-11-01") {
    return {
      candidateCount: 37,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 31 October releases and recoverable late 30 October material, then verified every published item against the original competent official record. Published the advance tax-devolution instalment, cotton-import customs exemption extension, DEPA for AI Training Handbook, ARAI's EV testing facilities, MoPR-CESL Panchayat EV-infrastructure MoU, Mizoram PMGSY-IV approvals, NVS-03's first orbit manoeuvre, and CCI's same-day combination approvals. Excluded National Unity Day ceremonies and speeches, Special Campaign reporting, recruitment and training notices, routine scholarship-deadline administration, individual awards, event-only notices, planned-but-not-yet-launched EPFO initiatives, duplicates, and releases without a durable policy, regulatory, institutional, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-31") {
    return {
      candidateCount: 43,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed new 30 October releases and recoverable late 29 October material, then verified every published item against the original competent official record. Published the National Social Security Board notification, High Level Committee on Banking for Viksit Bharat, Tamil Nadu BharatNet utilisation agreement, UPI online-booking expansion in the UAE and Singapore, Union Government September accounts, the India-BLEU Joint Economic Commission session, the IDBI strategic-restructuring clarification, and PM-KISAN's 24th instalment. Excluded speeches, ceremonial/observance material, Special Campaign reporting, recruitment and training notices, individual enforcement/seizure cases, routine visits and workshops, future-only announcements, duplicate Tawang and Cyclone Arnab material, and releases without a durable policy, regulatory, institutional, statistical or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-30") {
    return {
      candidateCount: 49,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed 29 October releases and late material not used in the 29 October desk, then verified every published item against the original competent official record. Published the trial Index of Services Production, green-hydrogen offtake commitments, ESIC's amnesty extension, Narmada Control Authority payment modalities, Ganga Flood Control Board restructuring and recharge app, the Delhi Declaration on local climate action, India Post-UTI KYC collaboration and the Tawang International Tourism Mart. Excluded speeches, greetings, routine Special Campaign reporting, recruitment and training notices, individual service/enforcement cases, ordinary port calls, prospective-only announcements including the planned PM-KISAN instalment, duplicate Cyclone Arnab material, and releases without a durable policy, regulatory, institutional, statistical or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-29") {
    return {
      candidateCount: 47,
      publishedCount: 9,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed fresh 28 October releases and recoverable 26-27 October material not used in the prior desk, then verified every published item against its original competent official release. Published India-Mexico PTA negotiation Terms of Reference, PM VGSY, the Container Manufacturing Promotion Scheme, the Khelo India Sports Goods Manufacturing Scheme, the DA/DR instalment, the India-Education-UNESCO clean-sport toolkit MoU, PMEGP margin-money subsidy, the Gyan Bharatam-BnF manuscript-preservation MoU, and TDB RDI support for indigenous green propulsion. Excluded speeches, greetings, routine workshops, Special Campaign reporting, recruitment notices, individual seizure/enforcement items, auction-schedule corrections, prospective-only visits and events, duplicate 27 October coverage, and releases without a durable policy, regulatory, institutional, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-28") {
    return {
      candidateCount: 61,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed new 27 October releases and recoverable 24-26 October material after the 27 October recovery desk, then verified every published item against its original competent official release. Published DAC capital-acquisition Acceptance of Necessity approvals, NCMC preparedness for Cyclone Arnab, NCB Operation Trident, the 11-crore Farmer ID milestone, Exercise Garuda Shakti, NGOPV Srishti’s launch, India’s CBD COP-17 biodiversity statement and the BRICS Parliamentary Forum Joint Declaration. Excluded speeches, greetings, ceremonial tours, Special Campaign reporting, recruitment notices, ordinary workshops and port calls, routine individual enforcement/seizure items, prospective-only announcements, items already covered on 27 October (including CIML), and releases without a durable policy, statutory, institutional, disaster-management, defence, scientific or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-16") {
    return {
      candidateCount: 38,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered substantive official material issued after the 12 October desk and verified each published development against its original linked release. Published September WPI, the NSAP continuation and renamed components, MSCARO 2026 for multi-state cooperatives, India's SIOFA accession approval, IDBI Bank strategic restructuring, the HLCDC public portal, TDB RDI support for the YETI autonomous logistics vehicle, and the 121st Sarvekshana issue. Excluded speeches, ceremonies, recruitment and cleanliness notices, individual enforcement or seizure cases, routine liquidity and market operations, local events and construction works, prospective event announcements, duplicate campaign material, and weakly durable releases. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily feeds.",
    };
  }

  if (runDate === "2026-10-12") {
    return {
      candidateCount: 29,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered late 11 October and reviewed 12 October releases, verifying every published development against its linked primary official source. Published the revised-base CPI release, TRAI telecom indicators, IMD's cyclone and marine WebGIS decision-support system, Exercise Tarang Shakti, RDIF's first fund-manager cohort, TDB's Peptris RDI agreement, PM-SETU shareholders' agreements, and the India-UK JETCO implementation statement. Excluded speeches, ceremonies, recruitment notices, cleanliness campaigns, local events, routine quality checks, individual enforcement actions, prospective announcements, duplicate campaign updates, routine energy-stock reporting, and releases without a durable policy, institutional, statistical, regulatory or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context; neither was treated as a daily feed.",
    };
  }

  if (runDate === "2026-09-06") {
    return {
      candidateCount: 10,
      publishedCount: 3,
      notes: "Checked PIB, RBI, SEBI, CCI, IFSCA, Supreme Court, Lok Sabha, Rajya Sabha, ECI, NITI Aayog, NDMA, MoSPI, MyGov, myScheme, state-portal directory, and monthly Yojana/Kurukshetra desks. Published ECLGS 5.0 uptake, coal/lignite-gasification application status, and RBI Second-Schedule inclusion. Excluded ceremonial Teachers’ Day material; routine auctions, VRRR operations and individual enforcement actions; routine SAIL performance; already-covered announcements; and desks with no qualifying new release.",
    };
  }

  if (runDate === "2026-09-07") {
    return {
      candidateCount: 7,
      publishedCount: 3,
      notes: "Recovered the full PIB ministry release index after the initial RSS-style pass missed substantive 5-6 September releases. Checked all 19 active registry desks: PIB; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra. Published National Biodiversity Authority Access and Benefit-Sharing disbursement, Vibrant Villages Programme two-phase coverage, and the 16th National Meet of State Biodiversity Boards and Union Territory Biodiversity Councils. Excluded ceremonial messages, meetings without a durable policy or institutional development, routine notices, and material already covered in prior briefs.",
    };
  }

  if (runDate === "2026-09-08") {
    return {
      candidateCount: 16,
      publishedCount: 6,
      notes: "Checked all active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and the monthly Yojana/Kurukshetra context desks. Published DAC Acceptance of Necessity approvals, NCAP/Swachh Vayu Sarvekshan progress, DGFT Certificate of Origin APIs, NITI Aayog PACT and the ZET Marketplace, the ECI October bye-election schedule, and IFSCA market-abuse regulations. Excluded ceremonial messages, speeches, routine workshops and recruitment notices, individual enforcement or public-issue entries, duplicate coverage, and releases without a durable policy, institutional, regulatory or exam-relevant development.",
    };
  }

  if (runDate === "2026-09-09") {
    return {
      candidateCount: 19,
      publishedCount: 5,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and the monthly Yojana/Kurukshetra context desks. Broadened candidate discovery through current-affairs materials and verified candidates against primary sources before publication. Published DoT's Financial Fraud Risk Indicator, PM-SETU ITI-cluster approvals, CRCS-Sahara refund-portal restoration, the coal-sector CSR framework, and Exercise Veer Guardian-2026. Excluded routine RBI liquidity operations, auctions, redemption prices and survey launches; ceremonies, speeches, workshops, recruitment and individual enforcement notices; stale items that predated the completed desk; duplicate coverage; and releases without a durable policy, institutional, regulatory or exam-relevant development.",
    };
  }

  if (runDate === "2026-09-10") {
    return {
      candidateCount: 27,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks and coaching/current-affairs discovery sources, then verified every published item against its primary official release. Published the two distinct CCEA rail multi-tracking packages, the 6G Call to Action endorsement, UIDAI's face-authentication SDK and sandbox, ORV Sagar Manthan, Rashtriya Poshan Maah 2026, Nasha Mukt Bharat Abhiyaan MoUs, and CeNS metal-free organic photocatalyst research. Excluded speeches, ceremony-only notices, routine meetings, workshops, awards, recruitment, enforcement and seizure notices, duplicates, prospective announcements and releases without durable exam relevance. Yojana and Kurukshetra remained monthly context only.",
    };
  }

  if (runDate === "2026-09-11") {
    return {
      candidateCount: 29,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened candidate discovery through trustworthy coaching and current-affairs materials, then verified every published item against its original primary official release. Published the Consumer Protection (E-Commerce) (Amendment) Rules, 2026; DILRMP 3.0 guidelines; NSO's first district-level ASUSE estimates; SEBI-RBI's Demat 2.0 tokenised-corporate-bond pilot; the national HPV vaccination milestone; commencement of the Bankers’ Books Evidence Act, 2026; State BOCW welfare and cess digital tools; and IPC's Enoxaparin reference substance. Excluded ceremonial visits and speeches, workshops and training events, routine recruitment, individual enforcement and recovery notices, port calls, stale material, duplicate coverage, and releases without a durable policy, institutional, regulatory, statistical or exam-relevant development. Yojana and Kurukshetra were checked only for newly available monthly context; neither was used as a daily news feed.",
    };
  }

  if (runDate === "2026-09-13") {
    return {
      candidateCount: 22,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened discovery through public current-affairs material, then verified every published item against an original official release. Published the BRICS New Delhi Declaration, the India-China bilateral border-peace record, India''s planned Kota Kinabalu consulate, the CSL-Drydocks World ship-repair JV, PMAY-U 2.0 sanctions, Badri-cattle OPU-IVF, the Colombo Security Conclave tabletop exercise, and PM-ABHIM facilities in Andhra Pradesh. Excluded routine speeches, ceremony-only releases, workshops, recruitment and enforcement notices, announcements without a durable development, duplicates already covered in the 11-12 September desks, and consultations or proposals not yet final. Yojana and Kurukshetra were checked only as monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-09-14") {
    return {
      candidateCount: 28,
      publishedCount: 8,
      notes: "Corrected the prior zero-brief audit after a fresh 19-desk sweep of PIB and ministry releases, RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme, State/UT authorities and Yojana/Kurukshetra as monthly context only. Coaching/current-affairs pages were used only for discovery, then every published item was checked against its original official release. Published SEMICON India institutional context, the IAF UAS Roadmap/Dronathon, Exercise Samudra Laksamana, India–MERCOSUR PTA-expansion negotiations, the electronic Certificates of Origin protocol, August WPI, August CPI and NMBA delivery data. Excluded Hindi Diwas greetings and speeches, awards, routine meetings, individual enforcement/seizure notices, personal-success stories, recruitment, duplicate BRICS coverage, proposals not yet final and releases without durable syllabus relevance. No unauthorised images were used.",
    };
  }

  if (runDate === "2026-09-16") {
    return {
      candidateCount: 31,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; State/UT authorities; and Yojana/Kurukshetra as monthly context only. Broadened discovery through public current-affairs material but verified every published item against an original competent-authority release. Published the Kishau Project agreement, DAY-NRLM-PFRDA Pension Sakhis, DRDO industry frameworks, BRIC-NIPGR SPROUT facility, legal-metrology GATCs, the August PLFS bulletin, the UPI MDR framework, Gujarat Gati Shakti Cargo Terminals, Exercise Yudh Abhyas and WCEF 2026. Excluded greetings, speeches, ceremonies, workshops, individual enforcement or recovery items, recruitment and event notices, duplicate/stale releases, unfinalised proposals and items without durable syllabus relevance. No unauthorised images were used.",
    };
  }

  if (runDate === "2026-09-15") {
    return {
      candidateCount: 32,
      publishedCount: 8,
      notes: "Corrected the prior zero-brief audit after a fresh 19-desk sweep of PIB and ministry releases, RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme, State/UT authorities and Yojana/Kurukshetra as monthly context only. Used coaching/current-affairs material solely to surface leads and verified each selected fact against its original official source. Published the Falta SEZ SiC-unit approval, August trade data, Special Campaign 6, SHREYAS, NISD’s TAPAS platform, CCPA’s dark-patterns order, CAQM enforcement review and the Varuna Elevated Corridor. Excluded greetings, speeches, personal-success stories, ceremony-only releases, routine workshops, recruitment, individual seizure/enforcement reports, repeat coverage already live in the 16 September desk, unfinalised proposals and items without durable syllabus relevance. No unauthorised images were used.",
    };
  }

  if (runDate === "2026-09-12") {
    return {
      candidateCount: 24,
      publishedCount: 8,
      notes: "Checked all 19 active source-registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Broadened candidate discovery through trustworthy coaching and current-affairs materials, but verified every published brief against its original official release or regulator record. Published TRAI's television-advertisement QoS repeal; consultation on a proposed stronger Seed Act; MoTA's FRA implementation review; Social Justice scholarship delivery reforms; India's 2026 BRICS chairship and summit; the PMMSY six-year fisheries update; BEE's commercial electric-cooking directory and standards work; and the ninth ASEAN-India agriculture and forestry ministerial meeting. Excluded a SEBI consultation paper because it is not a final regulatory action; speeches, workshops, training and ceremonial material with no durable policy or institutional development; routine recruitment and enforcement notices; individual court and election-event items without a durable development; unverified State-policy claims without an accessible original release; stale or duplicate material; and releases without exam relevance. Yojana and Kurukshetra were checked only as monthly context and were not used as daily news feeds.",
    };
  }
  if (runDate === "2026-09-17") {
    return {
      candidateCount: 35,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; State and UT authorities; and Yojana/Kurukshetra as monthly context only. Broadened discovery through public current-affairs material, then verified every published item against an original competent-authority release. Recovered qualifying late releases from 14-16 September. Published the EPFO wage-ceiling approval, low-value export RCMC exemption, India Electric Mobility Index, Trade Watch Quarterly, Net Zero Portal and NAPCC Dashboard, Swachh Seva Aankalan, CBFC reconstitution, UAPA terrorist-organisation designation, PM Vishwakarma milestone, and India-MERCOSUR electronic Certificates of Origin protocol. Excluded speeches, greetings, ceremonies, workshops, routine cleanliness or pending-matter notices, individual enforcement or seizure reports, recruitment material, duplicate coverage, unfinalised negotiation announcements, and releases without durable syllabus relevance. No unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-18") {
    return {
      candidateCount: 46,
      publishedCount: 9,
      notes: "Checked the 19 active registry desks, including PIB and ministry releases, RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme, State and UT authorities, and Yojana/Kurukshetra as monthly context only. Recovered late 17 September primary releases. Published India-New Zealand FTA implementation legislation, the 16th commercial coal-auction round, Sambalpur's Doppler Weather Radar, the NIOS primary-teacher bridge course, stem-cell-therapy safeguards, the ULB waste-management LCA tool, OneTag FASTag portability, August textile-export data and first soil-carbon payments. Excluded speeches, birthday/greeting material, cleanliness campaigns, workshops, personal stories, recruitment, individual competition decisions, pending draft Drugs Rules amendments, duplicate semiconductor-event coverage and weak items. No unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-19") {
    return {
      candidateCount: 38,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks, using coaching/current-affairs material only to surface leads and verifying every selected fact against a primary official source. Published SCO trade-minister outcomes, the India–Nepal IGSC, TRAI’s final UCC amendment, the conditional sugar-stockholding change, HAL platform deliveries, second NGMV steel cutting, NSO’s first district labour snapshot, Chouk–Karjat rail doubling, Semicon 2.0 and the 100-week Nasha Mukt Yuva campaign. Excluded speeches, greetings, personal stories, routine workshops and cleanliness material, individual enforcement cases, pending consultations, duplicate coverage from 14–18 September and weak items. Yojana and Kurukshetra were monthly context only; no unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-20") {
    return {
      candidateCount: 31,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks, including PIB and ministry releases, RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme and State/UT authorities; Yojana and Kurukshetra were used only as monthly context. Used public current-affairs/coaching material only to identify late candidates, then verified every published fact with the linked primary official release. Published NLMC monetisation recommendations, DDU-GKY 2.0 rollout preparation, the NGT mobile application, CAT Jammu infrastructure, the proposed Gwalior Telecom Manufacturing Zone, first NGMV keel laying, India International Water Week 2026 and PM-AJAY coverage. Excluded already-published Semicon, sugar, FASTag, climate-dashboard, trade-watch and waste-tool releases; speeches, greetings, individual awards, routine recruitment, workshops, personal stories, enforcement cases, unfinalised claims and low-syllabus-value notices. No unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-22") {
    return {
      candidateCount: 37,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks, including PIB and ministry releases, RBI, SEBI, CCI, IFSCA, NITI Aayog, NDMA, MoSPI, Supreme Court, Parliament, ECI, MyGov, myScheme and State/UT authorities. Secondary coaching/current-affairs material supplied leads only; every selected fact was checked against the linked primary official source. Published the National Accounts methods release, India–New Zealand FTA entry-into-force date, critical-mineral recycling concept paper, Sowa-Rigpa standards working group, Nal Jal Mitra rollout, legacy-dumpsite transformation context, Tumakuru Smart City handover and Ayurveda Day participation update. Excluded speeches, greetings, routine recruitment, workshops, individual enforcement actions, duplicate 20–21 September coverage, pre-event notices, and claims without a concrete syllabus-relevant development. Yojana and Kurukshetra were monthly context only; no unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-23") {
    return {
      candidateCount: 34,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Parliament; ECI; MyGov; myScheme; State and UT authorities; and Yojana/Kurukshetra as monthly context only. Used public current-affairs/coaching material only to surface leads, then verified every selected item against the linked competent-authority release. Published TRAI's voice-and-SMS STV amendment, NAMASTE delivery data, the PM-JAY eighth-year status, India Cine Hub, the OPEC-India Energy Dialogue, NHAI-SSNNL crossing coordination, UDAN Challenge Mode and the ANTF narcotics-control vision conference. Excluded speeches, greetings, routine cleanliness activity, recruitment, individual enforcement or seizure notices, pre-event notices, duplicate SEMICON, Ayurveda Day, India International Water Week and Veer Guardian coverage, and items without a concrete policy, institutional, regulatory or data development. Yojana and Kurukshetra were monthly context only; no unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-24") {
    return {
      candidateCount: 37,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Parliament; ECI; MyGov; myScheme; State and UT authorities; and Yojana/Kurukshetra as monthly context only. Coaching and public current-affairs material were used only to surface leads; every selected fact was verified against the linked official primary release. Published the access-controlled-highway framework, SAT-SAAW procurement, SLINEX-26, Kavach 4.0 on South Central Railway, the NSO domestic-tourism survey, TDB support for the e200X, the OneSCD Global Partnership, and RRI's quantum-measure experiment. Excluded four duplicate developments already published on 21–23 September, unfinalised consultation papers, speeches, greetings, routine recruitment, workshops, individual enforcement cases, pre-event notices and weak items. No unauthorised images were used.",
    };
  }
  if (runDate === "2026-09-21") {
    return {
      candidateCount: 34,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; State and UT authorities; and Yojana/Kurukshetra only as monthly context. Used public current-affairs material solely to surface candidates, then verified each published fact against its linked official release. Published August ICI, the NFI 2026 and Biovigilance Programme, the PM-SETU Kurukshetra ITI-cluster approval, Exercise Nomadic Elephant, indigenous APUs for T-72/T-90 tanks, DoT's Telecommunications Act safety action, AVYAY senior-support delivery and the CBN–Brahma Kumaris Yuva Raksha MoU. Excluded speeches, greetings, routine workshops, recruitment, personal stories, individual seizure/enforcement reports, preparation notices, previously covered 19–20 September material, proposals without a final action and weak items. No unauthorised images were used.",
    };
  }

  if (runDate === "2026-09-25") {
    return {
      candidateCount: 26,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered substantive releases issued after the 24 September desk and verified each published development against its original official source. Published the edible-oil basic-customs-duty reduction, FSSAI's draft paneer-labelling amendment, the National Formulary of India 2026 and Biovigilance Programme, MCA's Nidhi-company investor advisory, GalaxEye OptoSAR RDI support, commercialisation of bio-based biodegradable plastic under BioE3, IIT Gandhinagar's Taiwan semiconductor-research partnerships, and the updated Make in India backgrounder. Excluded speeches, ceremonies, routine workshops, individual infrastructure works, isolated enforcement/seizure notices, prospective events with no completed policy outcome, duplicates, and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context; neither was treated as a daily feed.",
    };
  }

  if (runDate === "2026-09-26") {
    return {
      candidateCount: 31,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered substantive releases issued after the 25 September desk and verified every published development against its original official source. Published the sixth MEE-TR cycle, PAIMANA's August infrastructure report, TDB RDI support for Agnikul's reusable launch vehicle, Arogya Manthan digital-health initiatives, pharma and medical-device PLI progress, the India-JICA forest-management capacity project, the Bhuj-Barauni Amrit Bharat Express, and ICAR's CSR agriculture partnerships. Excluded speeches, ceremonies, routine enforcement and liquidity operations, isolated awards or event notices, individual infrastructure works, duplicates and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context; neither was treated as a daily feed.",
    };
  }

  if (runDate === "2026-09-27") {
    return {
      candidateCount: 38,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered substantive late releases from 25-26 September and verified each published development against its original official source. Published CGTMSE cover on TReDS, the QUAD-at-Sea observer mission, TRAI's Digital Connectivity Rating platform, FCV tobacco working-capital assistance, the H2 market-borrowing plan, CPGRAMS August performance, Minority Affairs delivery partnerships, IFSCA's differential-distribution framework, India International Water Week outcomes, and CSIR-NIScPR's five-language science magazines. Excluded speeches, ceremonies, recruitment notices, routine enforcement or auction calendars, prospective events with no operational outcome, local construction works, duplicates and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context; neither was treated as a daily feed.",
    };
  }

  if (runDate === "2026-09-28") {
    return {
      candidateCount: 29,
      publishedCount: 9,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered substantive late releases published on 26-27 September and verified every published development against its original official source. Published ECI SIR access measures and ECINet review, Exercise Tarang Shakti, ADMM-Plus maritime-security cooperation, the Kandla e-methanol facility, India at WorldSkills Shanghai, NMDC's Bacheli-Nagarnar pellet and slurry project, Bharat Maritime Insurance Pool, resource recovery from organic waste, and the first LNG-powered train. Excluded speeches, ceremonies, recruitment notices, sports congratulatory messages, future-only announcements, routine enforcement or cleanliness drives, local construction works, duplicates and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context; neither was treated as a daily feed.",
    };
  }

  if (runDate === "2026-09-29") {
    return {
      candidateCount: 33,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed newly indexed 28 September releases and late material since the completed 28 September desk; verified every published item against the linked primary official release. Published the India-UAE investment task-force review, August telecom subscription indicators, Livestock Insurance Portal, Steel Industry Safety Council, FASTag Annual Pass milestone, India at COFO-28, IWC-70 cetacean conservation, and August IIP. Excluded speeches, ceremonies, recruitment, routine cleanliness activity, enforcement/seizure notices, local rail works, prospective-only launches, duplicate material, and weakly exam-relevant releases. Yojana and Kurukshetra were checked only as monthly context and were not used as daily feeds.",
    };
  }

  if (runDate === "2026-09-30") {
    return {
      candidateCount: 35,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed late 28-29 September releases and directly verified each published item against the linked primary official release. Published the MSME-MoSPI Statistical Business Register MoU, July trial ISP, PRAGATI-50, revised NCR GRAP, first PRAMAAN forest-and-wood certificates, the PMGSY-IV and PM-JANMAN impact study, TDB support for a multi-gas sensing platform, and the Tribal Affairs-IGNCA heritage MoU. Excluded speeches, ceremonies, routine cleanliness activity, recruitment, enforcement/seizure notices, local rail works, prospective workshops, duplicates and weakly exam-relevant material. Yojana and Kurukshetra were checked only as monthly context and were not used as daily feeds.",
    };
  }

  if (runDate === "2026-10-04") {
    return {
      candidateCount: 32,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered four substantive 30 September releases missed by the prior desk and verified every published item against its original official release. Published Green Energy Corridor Phase-III, Rabi MSPs for 2027-28, new CAFE norms, ECI's SIR schedule revision, a free-space QKD demonstration, five Classical Language Centres of Excellence, NABKISAN's WASH social bond and AIME 2026. Excluded speeches, ceremonial cleanliness drives, congratulatory and sports notices, individual enforcement actions, routine exercises and forward-only announcements including the scheduled Great Indian Bustard release. Yojana and Kurukshetra were checked only as monthly context and were not used as daily feeds.",
    };
  }

  if (runDate === "2026-10-07") {
    return {
      candidateCount: 41,
      publishedCount: 10,
      notes: "Recovery desk for the missed 5-6 October window. Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered and verified every published development against its linked primary official release. Published the Integrated Transport & Logistics Authority, SME Growth Fund, VB-G RAM G permissible-works schedule, expanded Index of Services Production proposal, CAQM PTZ-camera order, eSanjeevani milestone, India-Japan JCM operational manual, BrahMos naval fire-control contract, Project VeerAI RDI support and India-Switzerland State Visit outcomes. Excluded speeches, ceremonial and cleanliness drives, routine reviews, appointments, isolated enforcement or seizure notices, prospective events, duplicate 3-4 October coverage and weakly exam-relevant releases. Yojana and Kurukshetra were checked only as monthly context and were not used as daily feeds.",
    };
  }

  if (runDate === "2026-10-08") {
    return {
      candidateCount: 34,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed fresh 7 October material and recoverable substantive 5-6 October releases, verifying every published development against its linked primary official release. Published NCAHP's autonomous-board and registration regulations, MoSPI's environmental-economic accounts strategy, the revised MoD proof-range SOP, the Fleet Support Ship milestones, the India-UK Financial Markets Dialogue statement, TRAI's annual telecom indicators, the Bogibeel-Dhaka cargo voyage, the additive-manufacturing backgrounder, SC-beneficiary financial-scheme reporting, and NSO's first National Household Travel Survey findings. Excluded speeches, ceremonial and cleanliness activity, appointments, routine inspections and enforcement, individual CCI combination approvals, workshops, prospective events, duplicates, stale material and weakly exam-relevant releases. Yojana and Kurukshetra were checked only as monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-09") {
    return {
      candidateCount: 29,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered the substantive 7 October ICAR-Ghana agricultural-research MoU and reviewed fresh 8 October material, verifying every published development against the linked primary official release. Published 57th GST Council process-reform recommendations, the anti-cancer medicine trade-margin cap, JOSH Teams, SAREX-2026, NHAI's wildlife-mitigation framework, the ICAR-Ghana MoU, Jorhat silkworm-seed infrastructure and satellite-communications licensing clarification. Excluded speeches, ceremony-only and cleanliness activities, routine meetings and assessments, individual cases, prospective visits, duplicate material, and weakly exam-relevant releases. Yojana and Kurukshetra were checked only as monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-10") {
    return {
      candidateCount: 34,
      publishedCount: 10,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Recovered qualifying official releases from 5-7 October and reviewed fresh 9 October material, verifying every published development against its linked primary source. Published NSO's GSDP expenditure-side draft, MoSPI's environmental-economic accounts strategy, ITLA approval, SME Growth Fund commitment, the Rajya Sabha committee's NTA report, Great Indian Bustard rewilding, NCAHP regulations, the prescription-drug advertising draft, TRAI's DRM audit consultation and the India-Japan JCM manual. Excluded speeches, ceremonies, routine assessments and source-desk notices, isolated enforcement, individual appointments, prospect-only events, duplicates and weakly exam-relevant releases. Yojana and Kurukshetra were checked only as monthly context and were not used as daily news feeds.",
    };
  }

  if (runDate === "2026-10-11") {
    return {
      candidateCount: 37,
      publishedCount: 8,
      notes: "Checked all 19 active registry desks: PIB and ministry releases; RBI; SEBI; CCI; IFSCA; NITI Aayog; NDMA; MoSPI; Supreme Court; Lok Sabha; Rajya Sabha; ECI; MyGov; myScheme; the State/UT directory; and monthly Yojana/Kurukshetra context desks. Reviewed late 9 October and substantive 10 October releases, verifying every published development against its linked primary official source. Published NGOPV Shreyas, the India-hosted GI-AI4FS meeting, NBA seed-sector ABS distribution, the AITIGA review deliverables, the India Post-Blue Dart parcel agreement, PMDDKY's first-year implementation review, 153rd IPU Assembly outcomes and Nasha Mukt Yuva's first-month implementation report. Excluded speeches, ceremonies, local training and review meetings without a durable outcome, prospective announcements, routine enforcement and cleanliness notices, individual awards, duplicate themes and weakly exam-relevant releases. Yojana and Kurukshetra were checked only for newly available monthly context and were not used as daily news feeds.",
    };
  }

  return null;
}

function splitTopLevel(input: string) {
  const values: string[] = [];
  let start = 0;
  let depth = 0;
  let inSingleQuote = false;
  let inDollarQuote = false;

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];
    if (!inSingleQuote && char === "$" && next === "$") {
      inDollarQuote = !inDollarQuote;
      index += 1;
      continue;
    }
    if (!inDollarQuote && char === "'") {
      if (inSingleQuote && next === "'") {
        index += 1;
        continue;
      }
      inSingleQuote = !inSingleQuote;
      continue;
    }
    if (inSingleQuote || inDollarQuote) continue;
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === "," && depth === 0) {
      values.push(input.slice(start, index).trim());
      start = index + 1;
    }
  }
  values.push(input.slice(start).trim());
  return values;
}

function extractTuples(sql: string) {
  const valuesStart = sql.indexOf(") values");
  const conflictStart = sql.indexOf("\non conflict (slug)");
  if (valuesStart < 0 || conflictStart < 0) throw new Error("Current-affairs migration has an unsupported format.");
  const valuesSql = sql.slice(valuesStart + ") values".length, conflictStart).trim();
  const tuples: string[] = [];
  let start = -1;
  let depth = 0;
  let inSingleQuote = false;
  let inDollarQuote = false;

  for (let index = 0; index < valuesSql.length; index += 1) {
    const char = valuesSql[index];
    const next = valuesSql[index + 1];
    if (!inSingleQuote && char === "$" && next === "$") {
      inDollarQuote = !inDollarQuote;
      index += 1;
      continue;
    }
    if (!inDollarQuote && char === "'") {
      if (inSingleQuote && next === "'") {
        index += 1;
        continue;
      }
      inSingleQuote = !inSingleQuote;
      continue;
    }
    if (inSingleQuote || inDollarQuote) continue;
    if (char === "(") {
      if (depth === 0) start = index + 1;
      depth += 1;
    }
    if (char === ")") {
      depth -= 1;
      if (depth === 0 && start >= 0) tuples.push(valuesSql.slice(start, index));
    }
  }
  return tuples;
}

function decodeSqlText(value: string) {
  const trimmed = value.trim().replace(/::jsonb$/, "").trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) return trimmed.slice(2, -2);
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) return trimmed.slice(1, -1).replace(/''/g, "'");
  throw new Error("Current-affairs migration contains an unsupported text value.");
}

function parseBrief(tuple: string): Omit<CurrentAffairsBrief, "reviewed_at"> {
  const fields = splitTopLevel(tuple);
  if (fields.length !== 15) throw new Error(`Expected 15 current-affairs fields, received ${fields.length}.`);
  return {
    slug: decodeSqlText(fields[0]),
    published_on: decodeSqlText(fields[1]),
    title: decodeSqlText(fields[2]),
    summary: decodeSqlText(fields[3]),
    why_it_matters: decodeSqlText(fields[4]),
    background: decodeSqlText(fields[5]),
    source_title: decodeSqlText(fields[6]),
    source_url: decodeSqlText(fields[7]),
    source_publisher: decodeSqlText(fields[8]),
    source_published_on: decodeSqlText(fields[9]),
    prelims_takeaways: JSON.parse(decodeSqlText(fields[10])),
    quick_check: JSON.parse(decodeSqlText(fields[11])),
    visual_data: JSON.parse(decodeSqlText(fields[12])),
    status: "published",
  };
}

export async function loadReviewedCurrentAffairs() {
  const migrationsRoot = path.join(process.cwd(), "supabase");
  const files = await Promise.all(editorialMigrationFiles.map((file) => readFile(path.join(migrationsRoot, file), "utf8")));
  const reviewedAt = new Date().toISOString();
  const bySlug = new Map<string, CurrentAffairsBrief>();
  for (const sql of files) {
    for (const tuple of extractTuples(sql)) {
      const brief = parseBrief(tuple);
      bySlug.set(brief.slug, { ...brief, reviewed_at: reviewedAt });
    }
  }
  return Array.from(bySlug.values());
}
