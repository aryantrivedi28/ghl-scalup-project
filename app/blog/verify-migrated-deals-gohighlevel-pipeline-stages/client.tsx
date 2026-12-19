'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Copy,
  Linkedin,
  Twitter,
  BookOpen,
  Zap,
  MessageCircle,
  Phone,
  Rocket,
  Image as ImageIcon,
} from 'lucide-react';

const FAQS = [
  {
    q: 'What breaks most often when you migrate a pipeline into GoHighLevel, and how do you catch it early?',
    a: 'Stage mapping, status mapping and duplicates are the most common problems, followed by deals moved by workflows or integrations after import. Catch them early by importing a small test batch, then comparing counts and value totals by pipeline, stage and status against the source before importing the full dataset.',
  },
  {
    q: 'Do I need to create pipelines and stages before importing opportunities?',
    a: 'For a CSV opportunity import, yes. HighLevel says the Pipeline value should correspond to an existing pipeline and any stage you include must already exist in it. The native HubSpot importer is different: it imports pipelines and stages along with deals.',
  },
  {
    q: 'Why did my imported opportunities duplicate?',
    a: 'The usual causes are re-running the full import file, importing updates without the Opportunity ID (so HighLevel creates new opportunities instead of updating), and API upserts sent without the correct ID. Also check whether Allow Multiple Opportunities per Contact is enabled, because genuine multiple deals for one contact can look like duplicates.',
  },
  {
    q: 'Can I undo an opportunity import in GoHighLevel?',
    a: 'No. HighLevel states that completed imports do not have a one-click undo. For the HubSpot importer, overwritten values cannot be restored. Export your opportunity data before every import or bulk correction so you have a copy to restore from.',
  },
  {
    q: 'Does importing opportunities trigger GoHighLevel workflows?',
    a: "HighLevel's documentation does not say. The trigger articles confirm that manual stage moves fire Pipeline Stage Changed, but they do not cover imports, Bulk Edit or API writes. Test with five to ten records in a sandbox sub-account before importing everything, and keep stage-moving workflows controlled until you know.",
  },
  {
    q: 'How do I move many opportunities to the correct stage at once?',
    a: 'Use Bulk Edit. Filter to the opportunities that need the same change, select them, click Edit and update Pipeline, Stage, Status or other supported fields. If many records need different changes, a corrective CSV import with Opportunity IDs is usually safer.',
  },
  {
    q: 'Do deal notes and activity history come across during migration?',
    a: "It depends on the method. HighLevel's HubSpot importer brings across notes and emails (imported emails are read-only), with some limits such as no recurring tasks. HighLevel's opportunity CSV import article does not describe importing notes or activity history. For other CRMs and third-party tools, history transfer is not confirmed by HighLevel, so ask your provider and check samples after import.",
  },
];

export default function VerifyMigratedDealsClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-landed',
      'terms-change',
      'why-matters',
      'source-snapshot',
      'mapping-table',
      'normalise-status',
      'unmatched-stages',
      'map-owners',
      'import-method',
      'csv-imports',
      'hubspot-importer',
      'api-migrations',
      'third-party',
      'step-by-step',
      'reconcile',
      'find-errors',
      'workflow-moved',
      'trigger-workflows',
      'what-breaks',
      'correct-safely',
      'qa-checklist',
      'get-help',
      'faq',
    ];
    const handleScroll = () => {
      let currentSection = sections[0];
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= 180) currentSection = id;
        else break;
      }
      setActiveId(currentSection);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const tocItems = [
    { id: 'what-landed', title: 'What does "landed in the right stage" mean?' },
    { id: 'terms-change', title: 'The terms that change between CRMs' },
    { id: 'why-matters', title: 'Why pipeline-stage errors matter after a migration' },
    { id: 'source-snapshot', title: 'Take a source snapshot' },
    { id: 'mapping-table', title: 'Build a pipeline mapping sheet' },
    { id: 'normalise-status', title: 'Normalise opportunity statuses' },
    { id: 'unmatched-stages', title: 'Decide what to do with unmatched stages' },
    { id: 'map-owners', title: 'Map owners to existing GoHighLevel users' },
    { id: 'import-method', title: 'How your import method changes what to check' },
    { id: 'csv-imports', title: 'CSV opportunity imports' },
    { id: 'hubspot-importer', title: 'The HubSpot to GoHighLevel importer' },
    { id: 'api-migrations', title: 'API and custom migrations' },
    { id: 'third-party', title: 'Third-party migration tools' },
    { id: 'step-by-step', title: 'Step-by-step: check migrated opportunities' },
    { id: 'reconcile', title: 'Reconcile source and destination records' },
    { id: 'find-errors', title: 'Find wrong, blank, duplicate or missing opportunities' },
    { id: 'workflow-moved', title: 'Did a workflow or integration move your deals?' },
    { id: 'trigger-workflows', title: 'Does importing opportunities trigger workflows?' },
    { id: 'what-breaks', title: 'What breaks most often, and how to catch it early' },
    { id: 'correct-safely', title: 'How to correct stage assignments safely' },
    { id: 'qa-checklist', title: 'Final post-migration pipeline QA checklist' },
    { id: 'get-help', title: 'When to get help with a pipeline migration' },
    { id: 'faq', title: 'Frequently asked questions' },
  ];

  const definitionTable = [
    { term: 'Contact', def: 'The person associated with an opportunity', check: 'The opportunity is linked to the right person' },
    { term: 'Opportunity', def: 'A potential deal that moves through your pipeline', check: 'Every source deal exists once' },
    { term: 'Pipeline', def: 'The overall sales process you want to track', check: 'The deal is in the intended process (for example New Business, not Renewals)' },
    { term: 'Pipeline stage', def: 'A step within your sales process, such as New Lead, Booked Call or Closed', check: 'The deal is at the right step' },
    { term: 'Opportunity status', def: "The outcome field. HighLevel's CSV importer accepts Open, Won, Lost and Abandoned", check: 'Closed deals are not marked Open' },
  ];

  const mappingExampleTable = [
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Lead In', srcStatus: 'Open', ghlPipeline: 'New Business', ghlStage: 'New Lead', ghlStatus: 'Open', note: 'Direct mapping' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Contact Made', srcStatus: 'Open', ghlPipeline: 'New Business', ghlStage: 'Contacted', ghlStatus: 'Open', note: 'Renamed stage' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Demo Scheduled', srcStatus: 'Open', ghlPipeline: 'New Business', ghlStage: 'Booked Call', ghlStatus: 'Open', note: 'Direct mapping' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Proposal Made', srcStatus: 'Open', ghlPipeline: 'New Business', ghlStage: 'Proposal Sent', ghlStatus: 'Open', note: 'Direct mapping' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Negotiations Started', srcStatus: 'Open', ghlPipeline: 'New Business', ghlStage: 'Proposal Sent', ghlStatus: 'Open', note: 'Merged stage' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Any', srcStatus: 'Won', ghlPipeline: 'New Business', ghlStage: 'Closed', ghlStatus: 'Won', note: 'Status drives outcome' },
    { srcPipeline: 'Sales (Pipedrive)', srcStage: 'Any', srcStatus: 'Lost', ghlPipeline: 'New Business', ghlStage: 'Closed', ghlStatus: 'Lost', note: 'Map lost reason' },
    { srcPipeline: 'Renewals', srcStage: 'Up for renewal', srcStatus: 'Open', ghlPipeline: 'Renewals', ghlStage: 'Renewal Due', ghlStatus: 'Open', note: 'Separate pipeline' },
  ];

  const importMethodTable = [
    { method: 'CSV opportunity import', what: 'Pipeline and stage must already exist. The Opportunity ID is needed to update an existing opportunity', verify: 'Required fields, pipeline and stage mapping, IDs, status values, the Error tab' },
    { method: 'Native HubSpot importer', what: 'HubSpot deals are imported as opportunities, with pipelines and stages', verify: 'Record statuses, duplicate handling, skipped records, errors and warnings' },
    { method: 'API or custom migration', what: 'Behaviour depends on the endpoint and its matching logic', verify: 'Opportunity IDs, upsert behaviour, status, pipeline and contact matching' },
    { method: 'Third-party migration tool', what: 'Behaviour varies by provider and configuration', verify: 'Ask how records, IDs, owners, stages, statuses and errors are handled' },
  ];

  const stepsTable = [
    { step: '1. Record the source structure', check: 'Pipelines, stages in order, statuses, owners, deal IDs', where: 'Source CRM export', success: 'Dated snapshot with a record count', warning: 'Filtered or partial export', do: 'Re-export with all filters cleared' },
    { step: '2. Build the mapping sheet', check: 'Each source pipeline and stage, status and owner', where: 'Spreadsheet', success: 'No blank mapping rows', warning: 'Source stages with no target', do: 'Decide to create, merge or archive before import' },
    { step: '3. Confirm destination pipelines exist', check: 'Pipeline and stage names and order', where: 'Opportunities > Pipelines', success: 'Structure matches the sheet', warning: 'Missing or renamed stage', do: 'Create or rename before importing or correcting' },
    { step: '4. Check deals are in the intended pipelines', check: 'Count per pipeline', where: 'Opportunities > List View > Pipeline: All Pipelines', success: 'Counts per pipeline match source', warning: 'Deals piled into one pipeline', do: 'Fix the pipeline mapping; Bulk Edit Pipeline and Stage' },
    { step: '5. Verify stage assignments', check: 'Count per stage', where: 'Board view for each pipeline, or Export Opportunities', success: 'Stage distribution matches source', warning: 'Pile-up in the first stage', do: 'Fix stage mapping; re-import with IDs or Bulk Edit Stage' },
    { step: '6. Compare counts and import stats', check: 'Totals and logged errors', where: 'Export; Bulk Actions > Show Stats > Error tab; HubSpot Record view', success: 'Any gap is explained by logged errors, skips or exclusions', warning: 'Unexplained gap', do: 'Investigate missing records (see below)' },
    { step: '7. Check names, values, owners and statuses', check: 'Field values and totals', where: 'Export; Advanced Filters for Owner, Status, Opportunity Value', success: 'Values, owners and statuses match', warning: 'Zero or blank values, no owner, closed deals Open', do: 'Fix mapping or formatting; Bulk Edit' },
    { step: '8. Find blank or unmatched stages', check: 'Stage values not in the mapping sheet', where: 'Export compared with the mapping sheet', success: 'Every row matches a mapped stage', warning: 'Unknown or blank stage values', do: 'Correct the mapping; re-import those rows with Opportunity IDs' },
    { step: '9. Check duplicates and missing opportunities', check: 'Source deal IDs vs destination records', where: 'Export compared with the source snapshot', success: 'One opportunity per source deal', warning: 'Doubles after a second import; IDs absent', do: 'Confirm the correct record before removing extras; re-import missing rows' },
    { step: '10. Check for post-import moves', check: 'Stage or status changes after import', where: 'Advanced Filters: Last Stage Change Date, Last Status Change Date, Updated On; opportunity audit log; workflow enrollment history', success: 'No unintended changes after import time', warning: 'Changes seconds or minutes after import', do: 'Find the workflow or integration; pause it; correct records' },
    { step: '11. Correct records in a controlled way', check: 'Fix plan for each issue type', where: 'Bulk Edit, or CSV update with Opportunity IDs and "Don\'t update Empty Values"', success: 'Re-export shows the fix', warning: 'New duplicates', do: 'Always include Opportunity IDs; re-import failed rows only' },
    { step: '12. Recheck and document', check: 'Repeat the relevant checks', where: 'New export plus the QA checklist', success: 'Signed QA record', warning: 'Exceptions not written down', do: 'Record accepted exceptions and sign off' },
  ];

  const troubleshootingTable = [
    { problem: 'Deals in the wrong pipeline', cause: 'Pipeline column mapped to the wrong source field; one pipeline chosen for the whole file', verify: 'List View, All Pipelines, Pipeline column; count per pipeline', correct: 'Bulk Edit Pipeline and Stage together', type: 'Mapping' },
    { problem: 'Deals in the wrong stage', cause: 'Stage names differ in spelling, spacing or wording; stage column not mapped', verify: 'Export compared with the mapping sheet', correct: 'Re-import affected rows with Opportunity IDs, or Bulk Edit Stage', type: 'Mapping' },
    { problem: 'Source stage with no matching destination stage', cause: 'Source has more or different stages than GoHighLevel', verify: 'Blank rows in the mapping sheet', correct: 'Create the stage or merge by a written rule, then correct records', type: 'Mapping (design)' },
    { problem: 'Missing owners', cause: 'Owner column not mapped; user does not exist in the sub-account', verify: 'Owner filter for empty values', correct: 'Create or invite the user, then Bulk Edit Owner', type: 'Mapping' },
    { problem: 'Missing values or fields', cause: 'Currency symbols or text in value; custom field not created before import', verify: 'Opportunity Value filter; export check of custom fields', correct: 'Clean the data, re-import with Opportunity IDs and "Don\'t update Empty Values"', type: 'Mapping or source data' },
    { problem: 'Duplicate opportunities', cause: 'Full file re-run; Opportunity ID missing on update; API upsert without ID', verify: 'Export grouped by source ID, or by contact, pipeline and name', correct: 'Confirm the correct record, then remove extras; re-import failed rows only', type: 'Import process' },
    { problem: 'Missing opportunities', cause: 'Failed rows; contact missing; HubSpot deal without contact; API upsert overwrote another deal', verify: 'Count gap compared with the error log', correct: 'Fix and re-import only the missing rows', type: 'Import process' },
    { problem: 'Won deals showing as Open', cause: 'Status not mapped, or values outside Open, Won, Lost and Abandoned', verify: 'Status filter compared with source closed deals', correct: 'Bulk Edit Status, and Lost Reason where needed', type: 'Mapping' },
    { problem: 'Deals moved after import', cause: 'Opportunity workflows, integrations or syncs still running', verify: 'Last Stage Change Date after import; audit log; enrollment history', correct: 'Pause the workflow or sync, correct records, then re-test', type: 'Workflow or integration' },
    { problem: 'Different stage names cause confusion', cause: 'Same stage name in two pipelines; stages renamed mid-project', verify: 'Mapping sheet and export with the Pipeline column', correct: 'Use the pipeline and stage pair as the key', type: 'Mapping' },
    { problem: 'Inconsistent source data', cause: 'Free-text stages, duplicate source deals, departed owners', verify: 'Profiling the source snapshot', correct: 'Clean the source data before re-importing', type: 'Source data' },
  ];

  const correctionTable = [
    { situation: 'A small number of incorrect opportunities', recommended: 'Edit the records individually' },
    { situation: 'Many opportunities need the same correction', recommended: 'Use Bulk Edit' },
    { situation: 'Many opportunities need different corrections', recommended: 'Prepare a corrected CSV and re-import using Opportunity IDs' },
    { situation: 'Only some rows failed', recommended: 'Correct and re-import only the failed rows' },
  ];

  const qaChecklist = [
    'Source snapshot exported and saved with date and record count.',
    'Every source stage and status mapped, with no blank mapping rows.',
    'Destination pipelines and stages created and named according to the mapping.',
    'Count by pipeline matches the source, with all differences explained.',
    'Count and value totals by stage match the source.',
    "Won, Lost and Abandoned counts match the source's closed deals.",
    'No opportunity is missing an owner unless intentionally left unassigned.',
    'No duplicate opportunity exists for the same source deal ID.',
    'No unintended stage or status changes occurred after import.',
    'Corrections were made using Opportunity IDs and verified through a post-fix export.',
    'QA sign-off is recorded, including the reviewer, date and accepted exceptions.',
  ];

  const helpTriggers = [
    'Large opportunity datasets where sampling is not enough.',
    'Multiple pipelines with complex or merged stage mapping.',
    'Several source CRMs feeding one GoHighLevel account.',
    'API-based migrations where ID management and upsert behaviour matter.',
    'Multiple client sub-accounts migrating on the same timeline.',
    'Complicated owner and permission mapping.',
    'Duplicate or missing records that need careful reconciliation before anything is deleted.',
    'Existing workflows and integrations that may change opportunity data.',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your migration QA.</p>
      <Link
        href="/book-a-call"
        className="flex items-center justify-center gap-2 w-full bg-[#F8D000] text-[#0B1421] font-bold py-2.5 rounded-lg text-sm hover:bg-[#FFE44D] hover:shadow-lg transition-all duration-200"
      >
        Book a 30 min Free Call
        <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );

  return (
    <>
      <div className="fixed top-0 left-0 h-1 bg-[#0E9BF0] z-50 transition-all duration-100" id="progress-bar" />

      <nav className="bg-[#F8F9FB] border-b border-[#DDE1E9] py-3 px-4 md:px-6">
        <div className="max-w-[1080px] mx-auto flex items-center gap-2 text-xs md:text-sm text-[#5C6880] overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#0E9BF0] transition-colors">Home</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <Link href="/blog" className="hover:text-[#0E9BF0] transition-colors">Blog</Link>
          <ArrowRight className="w-3 h-3 text-[#96A0B5]" />
          <span className="text-[#1A2236] font-medium">Verify Migrated Deals in Pipeline Stages</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Migration</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Pipeline</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How to Verify Migrated Deals Landed in the Right GoHighLevel Pipeline Stages
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">GHL Scale Up Team</div>
              <div className="text-xs text-white/50">Product behaviour checked against HighLevel documentation on <span className="italic">19 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              After a GoHighLevel pipeline migration, an &ldquo;import completed&rdquo; message only tells you the file was processed. It does not prove your migrated deals are correct. To verify them, export the destination opportunities and compare them with a dated snapshot from your source CRM. Reconcile pipeline, stage, status, value and owner. Investigate every missing or duplicate record. Check whether a workflow or integration moved deals after the import. Correct mismatches with controlled methods such as Bulk Edit or an ID-based re-import, then export and verify again. In GoHighLevel, deals are called opportunities, so every check below happens in the Opportunities area.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Book a Free Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#step-by-step"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the 12-Step Process
              <ChevronDown className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-10">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 md:gap-12 items-start">

          <aside className="hidden lg:block lg:sticky lg:top-20 h-fit transition-all duration-300 ease-out order-1">
            <div className="mb-6"><ProjectHelpCard /></div>

            <nav className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-xs font-bold tracking-wider uppercase text-[#5C6880] mb-4 flex items-center gap-2">
                <BookOpen className="w-3 h-3" />
                In This Guide
              </div>
              <ul className="space-y-0.5 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#DDE1E9] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-[#96A0B5]">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToHeading(item.id)}
                      className={`block w-full text-left text-xs md:text-sm py-2 px-3 rounded transition-all duration-200 ${activeId === item.id
                        ? 'bg-[#0E9BF0] text-white font-medium shadow-sm'
                        : 'text-[#5C6880] hover:text-[#0E9BF0] hover:bg-white'
                        }`}
                    >
                      <span className="flex items-start gap-2">
                        {activeId === item.id && <span className="w-1.5 h-1.5 bg-white rounded-full flex-shrink-0 mt-1.5" />}
                        <span className="flex-1">{item.title}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="bg-[#0B1628] rounded-xl p-5 shadow-sm mt-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">GHL Scale Up Team</div>
                  <div className="text-xs text-white/50">GoHighLevel Expert Agency</div>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed mb-3">
                GoHighLevel implementation partner &middot; 200+ systems built globally.
              </p>
              <Link href="https://www.ghlscaleup.com" className="text-[#0E9BF0] text-xs hover:underline">ghlscaleup.com</Link>
            </div>

            <div className="bg-white border border-[#DDE1E9] rounded-xl p-4 shadow-sm mt-4">
              <div className="text-xs font-semibold text-[#5C6880] mb-3 uppercase tracking-wide">Share this guide</div>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.linkedin.com/company/ghl-scale-up" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A66C2] text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Linkedin className="w-3 h-3" /> LinkedIn
                </a>
                <a href="https://x.com/GHLScaleUp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold bg-black text-white px-3 py-1.5 rounded-md hover:opacity-85 transition-all">
                  <Twitter className="w-3 h-3" /> X
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#F0F2F5] text-[#1A2236] px-3 py-1.5 rounded-md hover:bg-[#DDE1E9] transition-colors"
                >
                  <Copy className="w-3 h-3" /> Copy link
                </button>
              </div>
            </div>
          </aside>

          <main className="min-w-0 order-2">

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 md:p-6 mb-8 lg:hidden">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#0E9BF0]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6880]">What&rsquo;s in this guide</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {tocItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToHeading(item.id)}
                    className="text-left text-sm text-[#5C6880] hover:text-[#0E9BF0] transition-colors py-1"
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:hidden mb-8"><ProjectHelpCard /></div>

            <div className="my-8 md:my-10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <div className="relative w-full bg-[#F8F9FB]">
                <Image
                  src="/blog/verify-migrated-deals-gohighlevel-pipeline-stages.png"
                  alt="Source CRM deals mapped to matching GoHighLevel pipeline stages during migration QA"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Source CRM deals mapped to matching GoHighLevel pipeline stages during migration QA</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide covers the quality check for deals only. If you are planning the whole move, start with our{' '}
              <Link href="/blog/gohighlevel-migration-checklist" className="text-[#0E9BF0] hover:underline">full GoHighLevel migration checklist</Link>{' '}
              and come back here once your opportunities are in.
            </p>

            <h2 id="what-landed" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What does &ldquo;landed in the right stage&rdquo; mean in GoHighLevel?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A migrated deal has landed correctly in GoHighLevel when it exists once, is attached to the right contact, sits in the intended pipeline and stage, and carries the right status, value and owner. Those are separate fields, and each one can be wrong independently.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s getting-started guide to pipelines and opportunities defines the building blocks like this:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Term</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">HighLevel definition</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check after migration</th>
                  </tr>
                </thead>
                <tbody>
                  {definitionTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.term}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.def}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The point most migrations get wrong is that stage and status are separate fields. Stage says where the deal sits in your process. Status says whether it is still live or has been decided. An opportunity can sit in a stage called &ldquo;Closed&rdquo; while its status is still Open. GoHighLevel does not infer the status from the stage name, so a closed-won deal can be in the right column and still count as an open deal in your reports.
            </p>

            <h2 id="terms-change" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Deals, opportunities and stages: the terms that change between CRMs
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Most CRMs use similar ideas under different names, which is where mapping errors start.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Deal vs opportunity.</strong> HubSpot, Pipedrive and many other CRMs say &ldquo;deal&rdquo;. Salesforce and GoHighLevel say &ldquo;opportunity&rdquo;. In this guide, &ldquo;migrated deals&rdquo; and &ldquo;opportunities&rdquo; mean the same records.</li>
              <li><strong className="text-[#1A2236]">Stage vs status.</strong> Some CRMs record won or lost as a stage. Others, such as Pipedrive, keep a separate status field. You need to know which model your source uses before you can map it to GoHighLevel&rsquo;s separate stage and status fields.</li>
              <li><strong className="text-[#1A2236]">Pipeline names.</strong> Two source pipelines might both have a stage called &ldquo;Qualified&rdquo;. The stage name alone does not identify the destination, so always map the pipeline and stage together.</li>
              <li><strong className="text-[#1A2236]">Owner.</strong> The salesperson responsible for the deal. In GoHighLevel the owner must be a user in the sub-account.</li>
            </ul>

            <h2 id="why-matters" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why pipeline-stage errors matter after a migration
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Wrong stages after a GoHighLevel pipeline migration are not a cosmetic problem. They affect anything that reads the pipeline:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Forecasts and reports.</strong> Value totals by stage are only as good as the stage and status data. Closed-won deals left as Open inflate the open pipeline.</li>
              <li><strong className="text-[#1A2236]">Rep follow-up.</strong> A deal that should be at proposal stage but sits in New Lead may get a first-touch call instead of a proposal follow-up, or no follow-up at all.</li>
              <li><strong className="text-[#1A2236]">Owner assignment.</strong> Deals assigned to the wrong user, or to no one, drop out of individual pipelines and task lists.</li>
              <li><strong className="text-[#1A2236]">Stage-based automation.</strong> HighLevel&rsquo;s Pipeline Stage Changed trigger fires when an opportunity moves stage, including when someone moves it manually, as long as the trigger&rsquo;s filters match. If an opportunity moves back to an earlier stage, the workflow triggers again. Correcting a misplaced deal by dragging it can therefore start a workflow you did not intend.</li>
              <li><strong className="text-[#1A2236]">Customer communication.</strong> If a workflow sends emails or SMS on stage changes, a deal moved by mistake can message a customer who has already bought, or who said no.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel does not document whether a CSV import itself fires opportunity workflows. That question is covered in the workflow section below.
            </p>

            <h2 id="source-snapshot" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Before checking anything: take a source snapshot and build a pipeline mapping sheet
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You cannot verify a migration without something to verify it against. The source snapshot is your reference copy of the truth, and the mapping sheet records every decision about where each deal should land.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Record the source pipeline and stage structure</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Before you change anything in either system, export from the source CRM:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>All deals, with filters cleared so the export is not partial.</li>
              <li>The source deal ID for every record.</li>
              <li>Pipeline names, and stage names in their order.</li>
              <li>Status (open, won, lost, or whatever your CRM uses).</li>
              <li>Deal value and currency.</li>
              <li>Assigned owner.</li>
              <li>The associated contact, with an identifier such as email.</li>
              <li>Relevant custom fields, dates and lost reasons.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Save the file with the export date and the total record count in its name or first row. If someone edits deals in the source CRM after this point, your comparison will drift, so agree a cut-off with the team.
            </p>

            <h3 id="mapping-table" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Build a source-to-GoHighLevel stage mapping table</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The mapping sheet lists every source pipeline and stage combination, and the GoHighLevel pipeline, stage and status it should become. If your destination stages still need designing, settle that first. Our guide to{' '}
              <Link href="/blog/ghl-pipeline-management" className="text-[#0E9BF0] hover:underline">designing GoHighLevel pipeline stages</Link>{' '}
              covers how to structure them.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              Illustrative example only. This is not real client migration data. It shows how a Pipedrive sales pipeline and a separate renewals pipeline might be mapped.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source CRM pipeline</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Source status</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GHL pipeline</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GHL stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">GHL status</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Mapping note</th>
                  </tr>
                </thead>
                <tbody>
                  {mappingExampleTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.srcPipeline}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.srcStage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.srcStatus}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ghlPipeline}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ghlStage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.ghlStatus}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Two rules from this example are worth copying:</strong></p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Use the pipeline and stage together as the key. If both pipelines had a stage called &ldquo;Proposal&rdquo;, the stage name alone could not tell you where a deal belongs.</li>
              <li>Let status decide closed outcomes. Won and lost deals map to a closing stage and the correct status, whatever stage they were in when they closed. This keeps the status field reliable for reporting.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              We also recommend storing the source deal ID on each opportunity, for example in an opportunity custom field. It gives you a stable key for finding duplicates and missing records later. This is our recommendation, not a HighLevel requirement.
            </p>

            <h2 id="normalise-status" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Normalise opportunity statuses
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GoHighLevel&rsquo;s CSV opportunity import accepts four status values: Open, Won, Lost and Abandoned. Every source status must be translated into one of these before import. Common translations include &ldquo;won&rdquo; or &ldquo;closed won&rdquo; to Won, &ldquo;lost&rdquo; or &ldquo;closed lost&rdquo; to Lost, and &ldquo;deleted&rdquo;, &ldquo;on hold&rdquo; or &ldquo;no response&rdquo; to Abandoned or Lost, depending on how your team reports them. Write the rule into the mapping sheet. If the status column is left unmapped, or its values do not match an accepted value, closed deals can arrive as Open and inflate your active pipeline.
            </p>

            <h2 id="unmatched-stages" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Decide what to do with source stages that have no match
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Every source stage needs an explicit decision before import. There are three sensible options:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Create a matching stage in the GoHighLevel pipeline, if the step still matters to the sales process.</li>
              <li>Merge it into an existing stage with a written rule, as &ldquo;Negotiations Started&rdquo; merges into &ldquo;Proposal Sent&rdquo; in the example.</li>
              <li>Archive or exclude it, if the pipeline or stage is no longer used. Record how many deals this affects, so the count difference is explained later.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A blank row in the mapping sheet is a deal with no destination.
            </p>

            <h2 id="map-owners" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Map owners to existing GoHighLevel users
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Each source owner should map to an existing user in the GoHighLevel sub-account. Create or invite missing users before you import. If a former employee owned deals, decide who inherits them. HighLevel&rsquo;s opportunity import article does not say how the importer handles an owner value that does not match a user. Do not rely on a fallback. Resolve the user mapping first, then check owners after import.
            </p>

            <h2 id="import-method" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How your GoHighLevel opportunity import method changes what you need to check
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              How you import opportunities into GoHighLevel determines which errors are likely. The checks later in this guide apply to every method, but each method has its own weak points.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Import method</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What happens</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to verify</th>
                  </tr>
                </thead>
                <tbody>
                  {importMethodTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.method}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For a wider view of which data moves and which has to be rebuilt, see{' '}
              <Link href="/blog/what-a-gohighlevel-migration-service-migrates" className="text-[#0E9BF0] hover:underline">what moves and what must be rebuilt in a GoHighLevel migration</Link>.
            </p>

            <h3 id="csv-imports" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">CSV opportunity imports</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              HighLevel&rsquo;s Importing Opportunities using a CSV file article sets out the rules that matter most for verification:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">The pipeline and stage must already exist.</strong> The Pipeline value in the CSV should correspond to an existing HighLevel pipeline, and any stage you include must already exist in that pipeline. The CSV import does not build your structure for you.</li>
              <li><strong className="text-[#1A2236]">Required fields.</strong> For an Opportunities-only import, each row needs a valid Contact ID, Opportunity Name and Pipeline.</li>
              <li><strong className="text-[#1A2236]">Accepted statuses</strong> are Open, Won, Lost and Abandoned.</li>
              <li><strong className="text-[#1A2236]">The Opportunity ID controls updates.</strong> A missing or incorrect Opportunity ID can lead the importer to create another opportunity instead of updating the existing one. This is the most common route to duplicates when correcting records.</li>
              <li><strong className="text-[#1A2236]">&ldquo;Don&rsquo;t update Empty Values&rdquo;</strong> keeps existing values unchanged when a CSV cell is blank. Use it when your correction file contains only the columns you intend to change.</li>
              <li><strong className="text-[#1A2236]">There is no one-click undo.</strong> Completed imports cannot be reversed with a button, so export the current state before any corrective import.</li>
              <li><strong className="text-[#1A2236]">Errors are logged.</strong> Under Bulk Actions, use Show Stats on the import and open the Error tab to see failed rows.</li>
              <li><strong className="text-[#1A2236]">Fix failed rows only.</strong> HighLevel advises against immediately re-importing the entire original file when only some rows failed. Correct the failed rows and import just those.</li>
            </ul>

            <h3 id="hubspot-importer" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">The HubSpot to GoHighLevel importer</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              HighLevel&rsquo;s native Import data from HubSpot feature works differently from a CSV import. According to the current documentation:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>HubSpot deals are imported as GoHighLevel opportunities.</li>
              <li>Pipelines and pipeline stages are imported, and stages keep their order.</li>
              <li>Duplicates are skipped by default. Alternatively, you can choose to overwrite existing records with HubSpot data. Overwritten values cannot be restored by the importer.</li>
              <li>Opportunities are matched by pipeline and associated contacts.</li>
              <li>The Record view lets you filter results by Created, Updated, Skipped, Error or Warning, and you can download the full error list as a CSV.</li>
              <li>A deal with no associated contact cannot be imported.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The documentation does not say how HubSpot deal owners or won and lost outcomes are mapped, so check owner and status on every HubSpot migration rather than assuming. Our{' '}
              <Link href="/blog/hubspot-to-gohighlevel-migration" className="text-[#0E9BF0] hover:underline">HubSpot to GoHighLevel migration</Link>{' '}
              guide covers the wider HubSpot move.
            </p>

            <h3 id="api-migrations" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">API and custom migrations</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If a developer or script writes opportunities through the HighLevel API, the matching rules matter more than the field mapping. The documented Upsert Opportunity endpoint works like this when no opportunity id is sent: a pipeline ID is required, and if a contact ID is also sent, the contact&rsquo;s most recent opportunity in that pipeline is updated. Otherwise a new opportunity is created.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              That creates a real overwrite risk. If one contact has three deals in the same pipeline and the script sends each without an opportunity ID, each write can update the most recent existing opportunity instead of creating three. You end up with one opportunity carrying the last deal&rsquo;s data and two deals missing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              To avoid this, store the mapping between each source deal ID and its GoHighLevel Opportunity ID as records are created, and send the Opportunity ID on every later update. The API&rsquo;s status values are open, won, lost and abandoned. Migrations from Salesforce often go through the API or a migration tool. See our{' '}
              <Link href="/blog/salesforce-to-gohighlevel-migration" className="text-[#0E9BF0] hover:underline">Salesforce to GoHighLevel migration</Link>{' '}
              guide for the source-side detail.
            </p>

            <h3 id="third-party" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Third-party migration tools</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Migration tools and services do not all behave the same way. Before you rely on one, ask for documentation or a test import that shows how it handles:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Pipeline and stage mapping.</li>
              <li>Status values.</li>
              <li>Owners.</li>
              <li>Opportunity IDs and source IDs.</li>
              <li>Duplicate records.</li>
              <li>Failed records, and where they are reported.</li>
              <li>Notes and activity history.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Then run the same verification steps below on the tool&rsquo;s output.
            </p>

            <h2 id="step-by-step" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Step-by-step: how to check migrated opportunities in GoHighLevel
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This 12-step process works for any import method. Steps 1 to 3 happen before or during import. Steps 4 to 12 verify the result. Run it first on a small test import, then on the full dataset.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Step</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What success looks like</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Warning signs</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to do if it fails</th>
                  </tr>
                </thead>
                <tbody>
                  {stepsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.step}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.success}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.warning}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.do}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 1: Record the source structure</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Export every deal from the source CRM with filters cleared, including deal IDs, pipeline, stage, status, value, owner and contact. Save it with the date and record count. This file is what every later check compares against, so do not edit the original. Work on a copy.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 2: Build the mapping sheet</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              List every source pipeline and stage pair, every status value and every owner, and fill in its GoHighLevel equivalent. If any row is blank, stop and make a decision before importing. A complete sheet turns &ldquo;is this right?&rdquo; into a lookup rather than a judgement call.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 3: Confirm destination pipelines exist</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Open Opportunities &gt; Pipelines and check that every destination pipeline and stage in the sheet exists with the expected name, in the expected order. For CSV imports this is required, because the importer expects the pipeline and stage to exist already. For the HubSpot importer, check that the imported structure matches what you planned. Write down any difference.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 4: Check that deals appear in the intended pipelines</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              In Opportunities, switch to List View using the toggle at the top right and choose All Pipelines from the pipeline dropdown. HighLevel&rsquo;s List View documentation confirms the Pipeline column shows which pipeline each opportunity belongs to. All Pipelines is not available in the board view, and the list cannot be sorted by stage in this view. Count opportunities per pipeline and compare with the source. If most deals sit in one pipeline, the pipeline column was probably mapped to the wrong source field, or a single pipeline was chosen for the whole file.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 5: Verify stage assignments</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Open each pipeline in the board view to see the distribution across stages, or use Export Opportunities from the three-dot menu at the top right of Opportunities. HighLevel&rsquo;s guide to pipeline, stage and opportunity IDs confirms the export contains opportunity, pipeline and stage data.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One caution: HighLevel&rsquo;s opportunity export changelog says the export includes only opportunities visible on the board. Clear filters and confirm which pipeline is selected before exporting. If you need every pipeline, export each one and combine them, then check the row count against what the view showed.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Count rows per pipeline and stage in your spreadsheet. A pile-up in the first stage of a pipeline usually means the stage column was not mapped or its values did not match the destination stage names.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 6: Compare counts and import statistics</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Compare the total source count with the total destination count. Then account for every difference using one of three explanations: a logged error, a skipped record, or a deliberate exclusion from the mapping sheet. For CSV imports, use Bulk Actions &gt; Show Stats and the Error tab. For the HubSpot importer, filter the Record view by Error, Warning and Skipped, and download the error CSV. A gap you cannot explain is the most important finding of the whole QA process.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 7: Check names, values, owners and statuses</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In the export, total opportunity value per pipeline and stage and compare it with the source. Then use Advanced Filters (the funnel icon in Opportunities, documented in HighLevel&rsquo;s filtering guide) to look for problems directly:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Owner filter to find opportunities with no owner or the wrong owner.</li>
              <li>Status filter to compare Open, Won, Lost and Abandoned counts with the source.</li>
              <li>Opportunity Value filter to find zero or blank values.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Blank values often come from currency symbols, thousands separators or text in the source value column.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 8: Find blank or unmatched stages</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Add a lookup column to your export that checks each pipeline and stage pair against the mapping sheet. Any row with a blank stage or a pair that is not in the sheet needs investigation. Spelling, extra spaces and stages renamed during the project are the usual causes. HighLevel does not document how the CSV importer treats differences in letter case or spacing, so treat any mismatch as an error rather than assuming it will be matched.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 9: Check for duplicates and missing opportunities</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Compare source deal IDs with destination records. If you stored the source ID in a custom field, this is a direct lookup. If not, match on contact, pipeline and opportunity name. Look for source IDs with no destination record (missing) and source IDs with more than one (duplicates). The sections below explain the common causes of each.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 10: Check for post-import moves</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Note the time the import finished. Then filter by Last Stage Change Date, Last Status Change Date and Updated On. Opportunities changed after the import, and before anyone started working them, need explaining. Open a suspicious opportunity, find its Opportunity ID in the lower-left area and click it to open the opportunity&rsquo;s audit log, as HighLevel&rsquo;s ID guide describes. Then check workflow enrollment history for any workflow that touches opportunities.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 11: Correct records in a controlled way</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Export the current state first. Then choose a correction method based on how many records are affected and whether they need the same change (see the correction section below). Include the Opportunity ID on every corrective CSV import so records are updated rather than duplicated.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step 12: Recheck and document</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Export again and repeat steps 4 to 10 for anything you corrected. Record who did the QA, the date, the final counts and any accepted exceptions, such as deals intentionally left out. That record is what lets you sign off the migration with confidence.
            </p>

            <h2 id="reconcile" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to reconcile source and destination records after a GoHighLevel pipeline migration
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Reconciliation is the part of data migration validation that proves the destination matches the source, rather than just looking about right. A matching total record count is not enough. You can have exactly the right number of opportunities and still have half of them in the wrong stage.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Compare counts by pipeline, stage and status</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Build a pivot table from the source snapshot and another from the GoHighLevel export, then compare:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Total opportunities.</li>
              <li>Opportunities per pipeline.</li>
              <li>Opportunities per pipeline and stage, using your mapping sheet to translate source stages.</li>
              <li>Open, Won, Lost and Abandoned counts.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Each difference should be explained by a logged error, a skipped record or a documented exclusion. If 40 deals were deliberately excluded with an archived pipeline, the sheet should say 40.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Compare opportunity value totals per stage</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Total the value per pipeline and stage on both sides. A stage with the right count but the wrong value total points to value problems, such as currency formatting, blank cells, decimal separators or values held in a different source field. A stage where both count and value are off usually points to a mapping problem.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Check opportunity owners</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Compare owner distribution: how many deals each person owns in the source and in GoHighLevel. Then filter for opportunities with no owner. Unless you deliberately left some unassigned, every owner gap needs fixing before reps start working the pipeline.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Sample records field by field</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Totals can hide offsetting errors. Pick a representative sample across every pipeline, stage and status, and compare each record with the source:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Opportunity name.</li>
              <li>Contact association.</li>
              <li>Pipeline.</li>
              <li>Stage.</li>
              <li>Status.</li>
              <li>Value.</li>
              <li>Owner.</li>
              <li>Source deal ID.</li>
              <li>Relevant custom fields.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For high-value deals or deals close to closing, check every record rather than a sample. The cost of a wrong stage is highest where the money is.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Use the import error log before re-importing</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Before you re-import anything, read the errors. For CSV imports, use Bulk Actions &gt; Show Stats &gt; Error tab to identify the failed rows. For the HubSpot importer, filter the Record view by Error and Warning and download the error list. Fix those rows and import only them. Re-running the complete file because a few rows failed is one of the fastest ways to create duplicates.
            </p>

            <h2 id="find-errors" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to find wrong, blank, duplicate or missing opportunities after migration
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Each type of error has a different cause and a different fix. These checks assume you have a fresh export and your mapping sheet open.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Opportunities in the wrong pipeline</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Use List View with All Pipelines selected and check the Pipeline column against your mapping sheet. Typical causes are a pipeline column mapped to the wrong source field, or one pipeline selected for a file that contained several. Correct groups of these with Bulk Edit, setting Pipeline and Stage together.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Opportunities in the wrong stage</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Compare each exported pipeline and stage pair with the mapping sheet. Look for misspelt stage names, extra spaces, stages renamed in GoHighLevel after the mapping sheet was written, and source stages that were never mapped. A cluster of deals in a pipeline&rsquo;s first stage is the classic sign of an unmapped stage column.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Missing opportunities</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              When the destination count is lower than expected, check these causes in order:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Failed CSV rows listed in the Error tab.</li>
              <li>Missing contacts. An Opportunities-only CSV import needs a valid Contact ID on every row. If the contact was not imported first, the opportunity has nothing to attach to.</li>
              <li>HubSpot deals without an associated contact, which the HubSpot importer cannot import.</li>
              <li>API upserts without an opportunity ID, which may have updated another opportunity for the same contact instead of creating a new one.</li>
            </ol>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Duplicate opportunities</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              GoHighLevel duplicate opportunities after migration usually come from one of these:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Re-running the full import after a partial failure.</li>
              <li>Importing corrections without the Opportunity ID, so the importer creates new records.</li>
              <li>API writes without the correct ID.</li>
              <li>Source deals that were already duplicated.</li>
              <li>Contacts with several genuine deals, which can look like duplicates but are not.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Check the Allow Multiple Opportunities per Contact setting at Settings &gt; Objects &gt; Opportunities, described in HighLevel&rsquo;s multiple opportunities article. When it is enabled, one contact can have several opportunities in the same pipeline. When it is disabled, new duplicates for the same contact in the same pipeline are restricted, but existing ones are not removed. Know which setting applied during your import before you decide what counts as a duplicate.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Do not delete anything until you have confirmed which record is correct, using the source deal ID and the audit log. Export both records before you remove one, so the data is not lost if you pick the wrong one.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Closed deals showing as Open</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Filter by Status = Open and compare the result with deals the source marks as won or lost. If closed deals appear as Open, the status column was either not mapped or contained values outside Open, Won, Lost and Abandoned. Remember that a stage named &ldquo;Closed&rdquo; does not set the status. Fix these with Bulk Edit on Status, adding Lost Reason where relevant.
            </p>

            <h2 id="workflow-moved" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Did a workflow or integration move your deals after import?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Sometimes an opportunity lands in the right stage and then moves. If your export looked right on day one and wrong on day two, something changed the record after the import. This is common in workflow migration to GoHighLevel, where rebuilt automations go live alongside the imported data.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Possible causes include:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Workflows using the Create Opportunity or Update Opportunity actions, which set a pipeline and stage (see HighLevel&rsquo;s Automating Opportunities).</li>
              <li>Workflows triggered by Pipeline Stage Changed or Opportunity Changed. The Opportunity Changed trigger fires when changes occur in an opportunity record, such as stage, value, assignment or custom field updates.</li>
              <li>Existing integrations, Zapier connections or webhooks that write to opportunities.</li>
              <li>Two-way syncs still connected to the old CRM, which can push old stages back.</li>
              <li>Manual changes by team members who started working the pipeline early.</li>
            </ul>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">How to find out what moved a deal</h3>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Note the import completion time.</li>
              <li>Filter by Last Stage Change Date, Last Status Change Date and Updated On in Advanced Filters to find opportunities changed after that time.</li>
              <li>Compare the timing. Changes within seconds or minutes of the import, across many records, point to automation. Scattered changes during working hours point to people.</li>
              <li>Open the opportunity&rsquo;s audit log by clicking its Opportunity ID.</li>
              <li>Check workflow enrollment history for workflows that act on opportunities. Our guide explains how to{' '}
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">check workflow enrollment history</Link>{' '}
                and execution logs.
              </li>
              <li>Review connected integrations and syncs, and disconnect any sync to the old CRM once cutover is complete.</li>
            </ol>

            <h2 id="trigger-workflows" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Does importing opportunities trigger workflows?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel&rsquo;s documentation does not say whether CSV imports, Bulk Edit changes or API writes fire Opportunity Created, Pipeline Stage Changed or Opportunity Changed workflows. The trigger articles describe manual stage moves but do not mention imports. Do not assume the answer either way.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test it. Before importing your full dataset, import five to ten test records into a sandbox sub-account that has the same workflows published, and check enrollment history afterwards. For background on how these triggers behave, see{' '}
              <Link href="/blog/gohighlevel-opportunity-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">how GoHighLevel opportunity triggers work</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              As a practical precaution, not a HighLevel requirement, keep stage-moving or customer-messaging workflows in draft, or otherwise controlled, until your test shows how they behave and QA has passed. Separately, HighLevel&rsquo;s contact CSV import has an optional setting to add imported contacts to a workflow. Leave it off during migration unless you mean to enrol every imported contact.
            </p>

            <h2 id="what-breaks" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What breaks most often in a GoHighLevel pipeline migration, and how do you catch it early?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The problems that break most often are stage mapping, status mapping, duplicates and post-import moves. You catch them early by importing a small test batch first and reconciling counts and value by stage, status and owner before importing everything. Each error type below has a different root cause. Fixing a workflow problem with a re-import, or a mapping problem by switching off workflows, wastes time.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Problem</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How to verify</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Safe correction</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Error type</th>
                  </tr>
                </thead>
                <tbody>
                  {troubleshootingTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.problem}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.correct}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Many of these start before the import. Our article on{' '}
              <Link href="/blog/ghl-migration-mistakes" className="text-[#0E9BF0] hover:underline">common GoHighLevel migration mistakes</Link>{' '}
              covers the planning errors behind them.
            </p>

            <h2 id="correct-safely" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to correct stage assignments safely in GoHighLevel
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The right correction method depends on how many opportunities are wrong and whether they need the same change.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Situation</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Recommended correction</th>
                  </tr>
                </thead>
                <tbody>
                  {correctionTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.situation}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.recommended}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Export the existing opportunity data before any bulk correction or re-import. HighLevel states that completed imports do not have a one-click undo, so your export is the only way back.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Bulk Edit is documented in HighLevel&rsquo;s Bulk Edit Opportunities article. Select the pipeline (or List View with All Pipelines), tick the opportunities, click Edit, add the fields to change and save. Supported fields include Pipeline, Stage, Status, Value, Owner, Follower, Source, Expected Close Date and Lost Reason. Use filters first so the selection contains only the records that need that exact change.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A corrective CSV re-import suits many records with different fixes. Include the Opportunity ID on every row so existing opportunities are updated. Enable &ldquo;Don&rsquo;t update Empty Values&rdquo; if your file leaves some columns blank, so blank cells do not wipe existing data. Without Opportunity IDs, the importer may create new opportunities alongside the old ones, and you have swapped one problem for another.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Because stage moves can fire Pipeline Stage Changed workflows, and HighLevel does not document whether Bulk Edit or imports do, check which workflows are active before applying corrections.
            </p>

            <h2 id="qa-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Final post-migration pipeline QA checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this CRM migration checklist to sign off the opportunities part of a GoHighLevel migration. Each item should be confirmed, or recorded as an accepted exception.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {qaChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{idx + 1}. {item}</span>
                </li>
              ))}
            </ul>

            <h2 id="get-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When to get help with a GoHighLevel pipeline migration
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Many teams can run this QA process themselves with a clean source export and a careful spreadsheet. Outside help becomes worthwhile when the checking itself is a project:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {helpTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Whoever does the work, a migration specialist should be able to explain how they validate records beyond reporting the number imported. Ask to see their mapping sheet, their reconciliation by pipeline, stage and status, and how they handle errors. Need help checking a GoHighLevel migration? GHL Scale Up can help assess your pipeline structure, opportunity mapping and post-migration validation requirements. Explore our{' '}
              <Link href="/services/migration" className="text-[#0E9BF0] hover:underline">GoHighLevel migration service</Link>.{' '}
              If the stages themselves need redesigning first, our{' '}
              <Link href="/services/crm-setup" className="text-[#0E9BF0] hover:underline">GoHighLevel CRM setup</Link>{' '}
              service covers pipeline structure.
            </p>

            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <details key={index} className="group border-b border-[rgba(28,35,33,0.08)]">
                  <summary className="flex justify-between items-center cursor-pointer list-none py-4 text-[0.92rem] font-semibold text-[#1A2236] hover:text-[#0E9BF0] transition-colors">
                    {faq.q}
                    <ChevronDown className="w-4 h-4 text-[#8A9BB0] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="text-sm text-[#5C6880] leading-relaxed pb-4">{faq.a}</p>
                </details>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Need help checking a GoHighLevel migration?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you verify it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Book a Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-migration-checklist" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Migration Checklist &rarr;</Link>
                <Link href="/blog/what-a-gohighlevel-migration-service-migrates" className="text-sm text-[#0E9BF0] hover:underline">What a Migration Service Migrates &rarr;</Link>
                <Link href="/blog/ghl-pipeline-management" className="text-sm text-[#0E9BF0] hover:underline">Designing GoHighLevel Pipeline Stages &rarr;</Link>
                <Link href="/blog/hubspot-to-gohighlevel-migration" className="text-sm text-[#0E9BF0] hover:underline">HubSpot to GoHighLevel Migration &rarr;</Link>
                <Link href="/blog/salesforce-to-gohighlevel-migration" className="text-sm text-[#0E9BF0] hover:underline">Salesforce to GoHighLevel Migration &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-opportunity-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Opportunity Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/ghl-migration-mistakes" className="text-sm text-[#0E9BF0] hover:underline">Common Migration Mistakes &rarr;</Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">GHL Scale Up Team</div>
                  <div className="text-xs text-[#5C6880]">GoHighLevel Expert Agency</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                Product behaviour checked against HighLevel documentation on 19 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
              </p>
              <Link href="/" className="text-[#0E9BF0] text-xs hover:underline mt-2 inline-block">ghlscaleup.com</Link>
            </div>
          </main>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{
        __html: `
          const progressBar = document.getElementById('progress-bar');
          if (progressBar) {
            window.addEventListener('scroll', () => {
              const scrollTop = window.scrollY;
              const docHeight = document.documentElement.scrollHeight - window.innerHeight;
              const progress = (scrollTop / docHeight) * 100;
              progressBar.style.width = Math.min(progress, 100) + '%';
            });
          }
        `
      }} />
    </>
  );
}