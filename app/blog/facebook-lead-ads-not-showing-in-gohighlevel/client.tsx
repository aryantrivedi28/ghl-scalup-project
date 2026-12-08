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
    q: 'Why are my Facebook leads not showing in GoHighLevel?',
    a: "The most common causes are LeadConnector missing from Meta's Lead Access, an expired Facebook connection, a form that is not enabled or mapped in GoHighLevel, the Page being connected to a different sub-account, or duplicate contact settings updating an existing contact. Sending one test lead and checking each stage shows which one applies.",
  },
  {
    q: 'How do I send a test lead from Facebook to GoHighLevel?',
    a: "Open Meta's Lead Ads Testing Tool, select your Page and the exact form used in your ad, delete any earlier test lead, then use Preview Form to submit an email and phone that are not already in your sub-account. Click Track Status until it shows success, then search for the contact in GoHighLevel.",
  },
  {
    q: 'Why can I only create one test lead per form?',
    a: 'Meta allows one test lead per form. To create another, delete the existing test lead in the testing tool first. Only the person who created the test lead can delete it.',
  },
  {
    q: 'Does a Facebook test lead trigger my GoHighLevel workflow?',
    a: 'HighLevel does not document this either way. A test lead is a real lead submission on that form, so a published workflow whose Page Is and Form Is filters match would be expected to enrol it, but you should confirm this in your own account. If the contact arrives but the workflow does not run, check the trigger filters and workflow status first.',
  },
  {
    q: 'How do I give LeadConnector access to my Facebook leads?',
    a: 'In Meta Business settings, go to Integrations > Leads Access, select the Page, click Assign CRMs, select LeadConnector and click Assign. If you cannot see these options, ask an admin of the business portfolio to make the change.',
  },
  {
    q: 'Why did my Facebook leads suddenly stop syncing?',
    a: 'Sudden stops are usually caused by an expired connection. HighLevel lists password changes, token expiry, the app being de-authorised, logging out of Facebook and Page permission changes as common causes. Check for the "Facebook connection has expired" email, then reconnect Facebook in the sub-account and resolve any Troubleshoot warnings.',
  },
  {
    q: 'Can I recover Facebook leads that never synced?',
    a: 'Often, yes. After fixing the cause, use Sync Leads under Troubleshoot on the Facebook integration card and choose a time range. It syncs all mapped forms across all connected Pages in that sub-account. HighLevel does not guarantee every lead can be recovered, so check the results afterwards.',
  },
  {
    q: 'Should I use Zapier instead of the native GoHighLevel integration?',
    a: 'For most accounts, the native integration is simpler because it has fewer moving parts. HighLevel mentions Zapier or Pabbly as alternatives, which can help in unusual setups, but they add another app that needs its own lead access and can fail independently. If you do use Zapier, our guide to connecting Zapier to GoHighLevel explains the setup.',
  },
];

export default function FacebookLeadAdsClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-it-means',
      'how-lead-reaches',
      'how-to-send-test',
      'ten-point-checklist',
      'troubleshooting-table',
      'recover-leads',
      'meta-or-ghl',
      'support-info',
      'prevent',
      'get-help',
      'faq',
      'takeaways',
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
    { id: 'what-it-means', title: 'What "Facebook leads not showing" actually means' },
    { id: 'how-lead-reaches', title: 'How a Facebook Lead Ad reaches GoHighLevel' },
    { id: 'how-to-send-test', title: "How to send a test lead using Meta's Lead Ads Testing Tool" },
    { id: 'ten-point-checklist', title: 'Trace the test lead: a 10-point checklist' },
    { id: 'troubleshooting-table', title: 'Facebook Lead Ads troubleshooting table' },
    { id: 'recover-leads', title: 'How to recover Facebook leads that did not sync' },
    { id: 'meta-or-ghl', title: 'Is the problem with Meta or GoHighLevel?' },
    { id: 'support-info', title: 'What to collect before contacting support' },
    { id: 'prevent', title: 'How to prevent Facebook Lead Ads from stopping' },
    { id: 'get-help', title: 'When should you get help?' },
    { id: 'faq', title: 'Frequently asked questions' },
    { id: 'takeaways', title: 'Key takeaways' },
  ];

  const failureTypes = [
    { type: '1. Delivery failure', what: 'The lead exists in Meta but never reaches GoHighLevel', see: 'No new contact, no activity, nothing at all', fix: 'Meta Lead Access, Page permissions, the GoHighLevel Facebook connection or form mapping' },
    { type: '2. Contact matching or visibility failure', what: 'The lead reached GoHighLevel but updated an existing contact, or sits somewhere you are not looking', see: '"Nothing arrived", yet an older contact was changed, or the contact is missing from your usual Smart List', fix: 'Duplicate contact settings, Smart List filters or the wrong sub-account' },
    { type: '3. Automation failure', what: 'The contact exists, but the expected workflow, notification or opportunity did not happen', see: 'Contact is in the CRM, but no SMS, email, task or pipeline card', fix: 'Workflow trigger filters, workflow status or workflow actions' },
  ];

  const chain = [
    'A person submits an Instant Form. This happens on a Facebook Page\u2019s lead ad, or on Instagram if the Instagram account is linked to that Page.',
    'Meta stores the lead and sends a notification. Meta records the lead against the Page and the form, then sends a near real-time notification (a webhook) to apps that are subscribed to that Page and allowed to receive its leads.',
    'LeadConnector must have Lead Access. In GoHighLevel\u2019s case, the app receiving that notification is called LeadConnector. It needs permission to retrieve leads from the Page. If a business admin has restricted lead access, LeadConnector may be excluded.',
    'The connected sub-account receives the lead. GoHighLevel routes the lead to the sub-account where that Facebook Page is connected. The Page admin who connected it needs to keep their access, or GoHighLevel can no longer fetch the data.',
    'The form must be enabled and mapped. GoHighLevel processes leads from forms that are enabled in its Facebook form field mapping, and places each answer into the CRM field you mapped it to.',
    'GoHighLevel creates or updates a contact. Depending on your duplicate contact settings, the lead becomes a new contact or updates an existing one with the same email or phone.',
    'A workflow can trigger. Workflows using the Facebook Lead Form Submitted trigger run only if their Page and form filters match the lead and the workflow is published.',
    'Follow-up actions run only if the workflow includes them. An opportunity, internal notification, email or SMS appears only because a workflow action creates it. The integration itself does not create opportunities or send messages.',
  ];

  const testSteps = [
    "Open the Lead Ads Testing Tool. It is at developers.facebook.com/tools/lead-ads-testing. Meta notes that the tool cannot be used in developer mode.",
    'Log in with the right Facebook profile. Use a profile that can advertise for the Page. The tool only lists Pages your profile has sufficient access to. If the Page you need is missing, your Page role is the first thing to check.',
    'Select the Facebook Page. Choose the Page that runs the ad, which should also be the Page connected to your GoHighLevel sub-account.',
    'Select the exact form. Choose the form your live ad actually uses. Duplicated or edited forms can look almost identical but carry different form IDs, so confirm the form name carefully.',
    "Check whether LeadConnector has access. HighLevel's troubleshooting guide says the LeadConnector app should appear in the testing tool. If it does not, LeadConnector lacks Lead Access for this Page; fix that before you go further (see check 2 below).",
    'Delete any earlier test lead for that form. Meta allows one test lead per form. If a test lead already exists, delete it first. Only the person who created the test lead can delete it.',
    'Create the test lead with unique details. Click Preview Form to enter your own answers, or Create Lead to submit dummy data. Previewing is better for GoHighLevel testing because you can use an email address and phone number that do not already exist in the sub-account, such as a new inbox and a team test number.',
    "Click Track Status. Meta's status starts as pending and changes once the notification is sent. Meta says this can take a few seconds, so refresh until you see success or failed. A failed status includes an error code column with the reason.",
    'Search for the test contact in GoHighLevel. In the sub-account connected to the Page, search Contacts for the exact email or phone you used. Allow a few minutes before concluding it has not arrived.',
    'Clean up. Delete the test lead in the testing tool so you can test again later, and delete or clearly tag the test contact in GoHighLevel so nobody on the sales team treats it as a real prospect.',
  ];

  const testingMistakes = [
    'Wrong Page or form selected. If you test a form that is not mapped in GoHighLevel, or a copy of the live form, the result tells you nothing about your live campaign.',
    'Reusing an email or phone that is already in the CRM. Depending on your duplicate contact settings, GoHighLevel may update that existing contact instead of creating a new one, so it looks as if nothing arrived.',
    'Forgetting to delete the previous test lead. Because Meta allows only one test lead per form, the tool will not create another until the old one is deleted.',
    'Checking the wrong sub-account. Agencies with several locations often search the sub-account they expect, not the one where the Page is actually connected.',
    "Assuming a workflow test proves Facebook delivery. Testing a workflow inside GoHighLevel shows that the workflow's actions work. It does not show that Meta can deliver a lead into the account.",
    'Profile without Page access. If you cannot see the Page or the form in the tool, your Facebook profile does not have enough access to that Page.',
  ];

  const checks = [
    {
      section: 'Meta side: was the lead created, and can LeadConnector reach it?',
      items: [
        {
          n: 1,
          title: 'Did Meta create the test lead?',
          where: 'The Lead Ads Testing Tool, using Track Status.',
          success: 'The test lead exists for your chosen Page and form, and Track Status changes from pending to success.',
          failure: 'The wrong Page or form was chosen, your profile lacks Page access, an older test lead is blocking a new one, or Meta could not deliver the notification (a failed status with an error code).',
          next: 'Fix the selection or role, delete the old test lead and try again. If Track Status shows failed, record the error code and continue with checks 2 to 4, which cover the most common reasons a connected app cannot receive leads.',
        },
        {
          n: 2,
          title: 'Does LeadConnector have Lead Access?',
          where: "The testing tool (LeadConnector should appear for the Page) and your Meta business portfolio settings under Integrations > Leads Access.",
          success: "LeadConnector is listed as a CRM with access to the Page's leads.",
          failure: 'A business admin has customised lead access and LeadConnector was never assigned, or its access was removed.',
          next: 'According to HighLevel, open Business Settings (through Meta Business Suite > Settings > More business settings if needed), go to Integrations > Leads Access, select the Page, click Assign CRMs, select LeadConnector and click Assign. Meta\u2019s own labels can change, so if yours differ, look for the lead access setting for CRMs on the Page.',
        },
        {
          n: 3,
          title: 'Are the Facebook Page and business permissions correct?',
          where: "Your Meta business portfolio (people, Pages and ad accounts) and the Page's own access settings.",
          success: 'The person who connected Facebook to GoHighLevel has full control (admin-level) access to the Page and an Admin or Employee role in the business portfolio. HighLevel also recommends that the same person owns the Page and the ad account.',
          failure: 'The connecting user lost Page access, left the business, or was never a full admin. Pages may also be missing from the GoHighLevel Page list.',
          next: 'Restore the right access, or have a current Page admin reconnect the integration in GoHighLevel.',
        },
      ],
    },
    {
      section: 'GoHighLevel side: connection, sub-account and form mapping',
      items: [
        {
          n: 4,
          title: 'Is the GoHighLevel Facebook connection active?',
          where: 'In the sub-account, Settings > Integrations, on the Facebook (or Facebook\u2013Instagram) card. If your account has moved to the Marketplace version, open the Facebook integration from there. Use the Troubleshoot option to see warnings such as missing permissions or unmapped forms.',
          success: 'The card shows as connected, with no missing-permission warnings.',
          failure: 'An expired or broken connection. HighLevel sends an email titled "Important: Facebook connection has expired" in this situation, and lists common causes: a Facebook password change, token expiry, the app being de-authorised, logging out of Facebook and changes to Page permissions. HighLevel also mentions a virtual assistant logging in from another country without a VPN as a possible cause.',
          next: 'Disconnect and reconnect Facebook, select the Page and click Connect Page. Then resolve any warnings in Troubleshoot.',
        },
        {
          n: 5,
          title: 'Is the correct Page connected to the intended sub-account?',
          where: 'The Facebook integration in each sub-account that might hold the Page.',
          success: 'The Page running the ad is connected in the sub-account where you expect the leads.',
          failure: 'The Page was connected in a different sub-account, or by a different team member. HighLevel notes that only the user who connected a Page can see it in the Page dropdown, so a colleague may not see what you connected.',
          next: 'Connect the Page in the intended sub-account, using a user with the right Facebook access. Agencies should record which user connected each Page in which sub-account.',
        },
        {
          n: 6,
          title: 'Is the correct lead form enabled and mapped?',
          where: 'Settings > Integrations > Facebook Form Field Mapping (in the Marketplace version, look for Manage forms, where you can also Refresh forms).',
          success: 'The live form appears and is enabled (HighLevel shows a blue tick), and its questions are mapped to the right GoHighLevel fields.',
          failure: 'The form is not enabled, it is a newer copy of the form that has not been mapped, or a custom field uses a type HighLevel does not support for Facebook mapping. HighLevel lists supported custom field types as Text, Large Text, Numerical, Phone, Monetary, Single Options, Date, Dropdown, Radio Options and Checkbox.',
          next: 'Refresh forms if the new form is missing, enable it and map every field you need. Then send a fresh test lead.',
        },
      ],
    },
    {
      section: 'Contact created or updated? The duplicate-contact trap',
      items: [
        {
          n: 7,
          title: 'Was a new contact created, or was an existing contact updated?',
          where: 'Search Contacts for the test email and phone, then open the contact record and its activity. Check your duplicate settings under Settings > Business Profile > Contact Deduplication Preferences.',
          success: 'One contact with the test details and a recent activity entry from the Facebook submission.',
          failure: "With Allow Duplicate Contact turned off, GoHighLevel matches incoming contacts on the primary field you choose (email by default, or phone), plus an optional secondary field. HighLevel's deduplication article explains that, in this mode, a form or Zapier submission matching an existing email or phone updates that contact rather than creating a new one, and that Facebook and Instagram contacts with a matching email or phone are merged into the existing record. The article does not list Lead Ads separately, so treat this as the likely explanation rather than a guarantee: if your test used details already in the CRM, the lead may have updated an old contact instead of appearing as a new one.",
          next: 'Repeat the test with an email and phone that do not exist in the sub-account. Separately, decide your duplicate policy on purpose. Turning duplicates on keeps every submission separate but leaves you more duplicate records to merge.',
        },
        {
          n: 8,
          title: 'Is the contact visible in the view or Smart List you are checking?',
          where: 'The full contact list first, then the Smart List your team actually uses.',
          success: 'The test contact appears in both.',
          failure: "The contact exists, but the Smart List's filters (for example by tag, owner, source or date) exclude it. This is a visibility issue, not a delivery issue.",
          next: 'Adjust the Smart List filters, or add a workflow action that tags Facebook leads consistently so they land in the right list.',
        },
      ],
    },
    {
      section: 'Lead arrived but the workflow did not run',
      items: [
        {
          n: 9,
          title: 'Did the Facebook Lead Form Submitted workflow trigger?',
          where: "The workflow's trigger settings, then the workflow's enrollment history and execution logs.",
          success: 'The workflow is published and the test contact appears in its enrollment history.',
          failure: 'The workflow is still in draft, or its trigger filters do not match the lead. The Facebook Lead Form Submitted trigger has two filters: Page Is and Form Is. HighLevel confirms the trigger supports one form per filter setup. To cover several forms, add another trigger with different filters in the same workflow, or use a separate workflow per form. With no filters, the trigger fires for any lead form on any connected Page.',
          next: 'Publish the workflow, point the filters at the live Page and form, and retest. For deeper diagnosis, see our guide to troubleshooting a workflow that will not trigger and how to check the enrollment history and execution logs.',
        },
        {
          n: 10,
          title: 'Did the workflow create the expected opportunity or perform the expected action?',
          where: "The workflow's actions and its execution logs, then the pipeline itself.",
          success: 'Each action ran for the test contact, and the opportunity appears in the right pipeline and stage.',
          failure: 'The workflow has no create-or-update opportunity action, points to the wrong pipeline or stage, or an action stopped with an error in the logs.',
          next: 'Fix the action and retest. Remember that the Facebook integration only delivers the contact; opportunities, notifications, emails and SMS exist only because a workflow creates them. For pipeline-specific problems, see our guide to opportunity workflows that are not triggering.',
        },
      ],
    },
  ];

  const troubleshootingRows = [
    { notice: 'The testing tool will not create a lead', cause: 'Wrong Page or form, missing Page role, or an existing test lead on the form', verify: 'Page and form dropdowns in the testing tool', do: 'Select the right Page and form, get the right Page access, delete the old test lead' },
    { notice: 'LeadConnector does not appear', cause: 'Lead Access restricted or removed', verify: 'Meta Business settings > Integrations > Leads Access', do: 'Assign LeadConnector as a CRM for the Page' },
    { notice: 'Pages missing in GoHighLevel, or leads stopped after staff changes', cause: 'Connecting user lost Page or business access', verify: 'Business portfolio people and Page access', do: 'Restore access or reconnect with a current Page admin' },
    { notice: '"Facebook connection has expired" email, or warnings on the Facebook card', cause: 'Expired or broken connection', verify: 'Settings > Integrations > Facebook card > Troubleshoot', do: 'Disconnect, reconnect, select the Page and resolve warnings' },
    { notice: 'Leads arrive in a different sub-account, or nowhere', cause: 'Page connected in another sub-account', verify: 'Facebook integration in each sub-account', do: 'Connect the Page in the intended sub-account' },
    { notice: 'Track Status shows success, but no contact appears', cause: 'Form not enabled or not mapped, or a new form version', verify: 'Facebook Form Field Mapping / Manage forms', do: 'Refresh forms, enable and map the live form' },
    { notice: 'An older contact changed instead of a new one appearing', cause: 'Duplicate contact matching on email or phone', verify: 'Search the test details; Contact Deduplication Preferences', do: 'Retest with unique details; set the duplicate policy deliberately' },
    { notice: "Contact exists but not in the team's list", cause: 'Smart List filters exclude it', verify: 'Compare the full contact list with the Smart List', do: 'Adjust filters or tag Facebook leads via workflow' },
    { notice: 'Contact exists, no workflow enrollment', cause: 'Draft workflow, or Page Is / Form Is filter mismatch', verify: 'Trigger settings, enrollment history', do: 'Publish, fix filters, add a trigger per form' },
    { notice: 'Contact enrolled, no opportunity', cause: 'Missing or misconfigured opportunity action', verify: 'Workflow actions and execution logs', do: 'Add or fix the opportunity action' },
  ];

  const syncSteps = [
    'Fix the underlying problem first: Lead Access, permissions, the connection or form mapping. Sync Leads relies on the same access as automatic delivery.',
    'Open Settings > Integrations, click Troubleshoot on the Facebook card and clear any warnings.',
    'Choose Sync Leads and select a time range from the dropdown.',
    'Review the summary GoHighLevel shows, then confirm.',
    'Check that the missing leads now appear in your contacts.',
  ];

  const metaEvidence = [
    'Track Status shows failed with an error code.',
    'LeadConnector does not appear in the testing tool or in Lead Access.',
    'You cannot see the Page or form in the testing tool.',
    'The Page has quality or advertising restrictions in Meta.',
  ];

  const ghlEvidence = [
    'Track Status shows success and LeadConnector has access.',
    'The Facebook card in GoHighLevel shows no missing permissions and the form is enabled and mapped.',
    'Yet no contact appears after several minutes, and Sync Leads does not bring it in.',
  ];

  const automationEvidence = [
    'A contact was created, or an existing contact was updated with the test details.',
    'The workflow did not enrol the contact, or the opportunity did not appear.',
  ];

  const supportInfo = [
    'The sub-account name and ID.',
    'The Facebook Page name and Page ID.',
    'The form name and form ID.',
    'The test lead ID and the Track Status result, including any error code.',
    'The submission time, with time zone.',
    'Screenshots of the GoHighLevel Facebook card, the Troubleshoot panel (including any missing permissions) and the form field mapping.',
    'Whether you received the "Facebook connection has expired" email.',
    'Recent changes: Page admins added or removed, password changes, new team members or changes to other integrations.',
  ];

  const preventHabits = [
    'Recheck the connection after any Page admin, role or password change. These are among the causes HighLevel lists for expired connections. Open the Facebook card and run Troubleshoot after any such change.',
    'Act on the expiry email straight away. HighLevel\u2019s "Important: Facebook connection has expired" email is the documented warning sign. Make sure it goes to an inbox someone actually reads.',
    'Run a routine test lead. Send a test lead before every new campaign or new form, and periodically on long-running campaigns. It takes a few minutes and confirms the whole path still works.',
    'Confirm the sub-account and form before launch. Check that the form the ad uses is the one that is enabled and mapped, especially after editing or duplicating a form.',
    'Document who connected each Page. For agencies managing several sub-accounts, keep a simple record of which Page is connected in which sub-account, by which user, and which workflows depend on it. When a team member leaves, you will know what to reconnect.',
  ];

  const helpTriggers = [
    'Permissions and connections are tangled across several people, business portfolios or ad accounts.',
    'Multiple Pages and sub-accounts are involved, and it is unclear which Page feeds which account.',
    'Test leads succeed but real leads still go missing.',
    'Live workflows, pipelines and follow-up sequences must keep running while the integration is repaired.',
  ];

  const keyTakeaways = [
    '"Leads not showing" is three different problems: delivery, contact matching and automation. Identify which one you have before changing settings.',
    "One test lead from Meta's Lead Ads Testing Tool, traced stage by stage, is the fastest way to find the break.",
    'Use an email and phone that are not already in your CRM, or your test may update an old contact.',
    'Facebook delivers contacts; workflows create opportunities and messages. Check them separately.',
    'Fix the cause before using Sync Leads, and keep a routine test lead in your launch checklist.',
  ];

  const sources = [
    'HighLevel: Facebook Lead Ad Integration & Troubleshooting Guide (modified 3 December 2026)',
    'HighLevel: Step-by-Step Guide to Facebook Integration in HighLevel (modified 13 November 2026)',
    'HighLevel: Facebook Multi-Page Troubleshoot (modified 7 October 2025)',
    'HighLevel: Multiple Facebook Pages: Troubleshooting CTA and Sync Lead Features (modified 29 July 2025)',
    'HighLevel: Workflow Trigger: Facebook Lead Form Submitted (modified 24 April 2025)',
    'HighLevel: Allow Duplicate Contacts (Contact Deduplication Preferences) (modified 7 April 2026)',
    'Meta for Developers: Lead Ads Testing and Troubleshooting',
    'Meta for Developers: Retrieving Leads',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your Facebook integration.</p>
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
          <span className="text-[#1A2236] font-medium">Facebook Lead Ads Not Showing</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Troubleshooting</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">Facebook Lead Ads</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Integration</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            Facebook Lead Ads Not Showing in GoHighLevel? How to Trace a Test Lead
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 8 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              If your Facebook leads are not showing in GoHighLevel, stop guessing and send one test lead. Use Meta&rsquo;s Lead Ads Testing Tool to submit a lead on the exact Page and form your ad uses, then follow that single lead through each stage: Meta creating it, the LeadConnector app&rsquo;s access to your leads, the GoHighLevel Facebook connection, form mapping, contact creation and, finally, your workflow. The first stage where the test lead stops is where your problem is.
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
              href="#ten-point-checklist"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the 10-Point Checklist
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
                  <div className="text-sm font-bold text-white">Radhika Agrawal</div>
                  <div className="text-xs text-white/50">VP Growth, GHL Scale Up</div>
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
                  src="/blog/facebook-lead-ads-not-showing-in-gohighlevel.png"
                  alt="Flow diagram tracing a Facebook lead ads test lead from Meta through LeadConnector to a GoHighLevel contact and workflow"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Flow diagram tracing a Facebook lead ads test lead from Meta through LeadConnector to a GoHighLevel contact and workflow</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              That approach matters because &ldquo;my leads are not showing&rdquo; can describe three very different problems. Sometimes the lead never leaves Meta. Sometimes it reaches GoHighLevel but updates an existing contact or sits in a view nobody is checking. And sometimes the contact is there, but the workflow that should text the lead, notify your team or create an opportunity never runs. Each has a different fix, and fixing the wrong one wastes time while your ad budget keeps spending.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This guide is for business owners, marketers and agencies who have already connected Facebook or Instagram Lead Ads to a GoHighLevel sub-account. If you use GoHighLevel&rsquo;s own forms rather than Facebook Instant Forms, our guide to{' '}
              <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">GoHighLevel form submitted workflows</Link>{' '}
              is the better starting point.
            </p>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>Note on menu names:</strong> HighLevel is moving its Facebook connection into the Marketplace integration, so some labels in your account may differ from the ones in this guide. The checks are the same; only the button names may change. Menu paths below were checked against HighLevel&rsquo;s help centre in December 2026.
              </p>
            </div>

            <h2 id="what-it-means" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              First, understand what &ldquo;Facebook leads not showing&rdquo; actually means
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before you change any settings, work out which of these three failures you are dealing with. They look identical from the outside, which is why so many fixes miss.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Failure type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What has happened</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you typically see</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where the fix usually is</th>
                  </tr>
                </thead>
                <tbody>
                  {failureTypes.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.what}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.see}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A single test lead tells you which row you are in. If no contact appears anywhere, you have a delivery problem. If a contact appears or an existing one changes, delivery worked and you are looking at matching or automation. Keeping these separate stops you from reconnecting Facebook when the real problem is a workflow filter, or rebuilding a workflow when Facebook was never delivering in the first place.
            </p>

            <h2 id="how-lead-reaches" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How a Facebook Lead Ad reaches GoHighLevel
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A Facebook lead does not jump straight into your CRM. It passes through several handovers, and each one can fail on its own. Here is the chain in plain language:
            </p>
            <ol className="space-y-3 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {chain.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-4">
              <p className="text-sm text-[#1A2236]">
                <strong>What is LeadConnector?</strong> LeadConnector is the name of the app that GoHighLevel uses to connect to Meta. When you look at Lead Access in Meta Business settings, or at the apps listed in Meta&rsquo;s testing tool, you will see &ldquo;LeadConnector&rdquo; rather than &ldquo;GoHighLevel&rdquo;. If LeadConnector is missing there, GoHighLevel cannot receive your leads, however well the rest of your account is set up.
              </p>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Stages 1 to 5 are about delivery. Stage 6 is about matching. Stages 7 and 8 are about automation. That is the same split as the table above, and it is the order you should troubleshoot in.
            </p>

            <h2 id="how-to-send-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to send a test lead using Meta&rsquo;s Lead Ads Testing Tool
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The most dependable way to check a Facebook Lead Ads integration, whether before you launch a campaign or after leads go missing, is to send a test lead. Meta&rsquo;s Lead Ads Testing Tool (sometimes called the Facebook lead ads testing tool) lets you create a lead on a specific Page and form without running an ad, and shows whether Meta successfully delivered it to connected apps.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Step-by-step: how to test Facebook Lead Ads with GoHighLevel</h3>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {testSteps.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Test lead vs real lead: what is different?</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Meta describes test leads as organic leads that are not tied to any ad. That has two practical consequences. First, ad-level details such as the ad, ad set or campaign will be empty on the test lead, so do not expect them to appear in GoHighLevel. Second, test leads are not counted in your ad reporting.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A test lead proves the delivery path from that Page and form into GoHighLevel. It does not prove that your ad is approved, delivering or targeting the right audience. If test leads arrive but real ones do not, check the ad itself in Ads Manager: is it active, and does it use the same form you tested?
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Facebook Lead Ads Testing Tool not working? Common testing mistakes</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Most failed tests are caused by the test, not the integration. Check these before you assume something is broken:
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {testingMistakes.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="ten-point-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Trace the test lead through GoHighLevel: a 10-point checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Work through these checks in order and stop at the first one that fails. Each check includes what to look for, where to find it, what success looks like and what to do next.
            </p>
            <div className="space-y-8 mb-6">
              {checks.map((group, gIdx) => (
                <div key={gIdx}>
                  <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mb-3">{group.section}</h3>
                  <div className="space-y-4">
                    {group.items.map((item) => (
                      <div key={item.n} className="border-l-4 border-[#0E9BF0] pl-4 mb-3">
                        <p className="text-sm md:text-base font-bold text-[#1C2E4A] mb-1">{item.n}. {item.title}</p>
                        <p className="text-sm text-[#5C6880] mb-1"><strong className="text-[#1A2236]">Where to check:</strong> {item.where}</p>
                        <p className="text-sm text-[#5C6880] mb-1"><strong className="text-[#1A2236]">Success looks like:</strong> {item.success}</p>
                        <p className="text-sm text-[#5C6880] mb-1"><strong className="text-[#1A2236]">Failure may indicate:</strong> {item.failure}</p>
                        <p className="text-sm text-[#5C6880]"><strong className="text-[#1A2236]">Next step:</strong> {item.next}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>A note on test leads and workflows:</strong> HighLevel&rsquo;s documentation does not state whether a lead created with Meta&rsquo;s testing tool always fires the Facebook Lead Form Submitted trigger. If your test contact arrives but the workflow does not enrol it, check the trigger filters first, then confirm with a real submission from a low-risk live ad before concluding the workflow is broken.
              </p>
            </div>

            <h2 id="troubleshooting-table" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Facebook Lead Ads troubleshooting table
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this as a quick reference once you know the symptom.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you notice</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How to verify</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to do</th>
                  </tr>
                </thead>
                <tbody>
                  {troubleshootingRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.notice}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.do}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="recover-leads" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to recover Facebook leads that did not sync
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Once you have fixed the cause, GoHighLevel&rsquo;s Sync Leads option can bring in leads that did not arrive automatically. It sits under Troubleshoot on the Facebook integration card.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {syncSteps.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Know its limits before you rely on it.</strong> HighLevel states that Sync Leads syncs all mapped forms across all Facebook Pages connected to the sub-account; you cannot sync a single Page. HighLevel also positions it for leads that are not syncing automatically, not as a routine manual import. HighLevel does not document how far back you can go, how many leads can be synced at once or exactly how synced leads interact with existing contacts, so check the results carefully afterwards.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Recovery is not guaranteed for every lead. Whether a lead can still be retrieved depends on Meta as well as GoHighLevel, and leads from forms that were never mapped may need to be mapped before they can sync. Meta also offers its own ways to view and download leads, which can serve as a reference while you investigate. Also note that recovered leads may or may not enrol in your Facebook Lead Form Submitted workflows, so check enrollment before assuming follow-up has started.
            </p>

            <h2 id="meta-or-ghl" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Is the problem with Meta or GoHighLevel?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Your test lead gives you evidence, not guesses. Here is how to read it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Evidence pointing to Meta:</strong></p>
            <ul className="space-y-2 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              {metaEvidence.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Fix roles and Lead Access first. If the test still fails, the issue sits with your Meta business setup, and Meta&rsquo;s business support is the right place to escalate.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Evidence pointing to GoHighLevel:</strong></p>
            <ul className="space-y-2 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              {ghlEvidence.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              That combination suggests a problem on the GoHighLevel side, and HighLevel support is the right escalation.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Evidence that the integration worked but automation did not:</strong></p>
            <ul className="space-y-2 mb-3 text-sm text-[#5C6880] list-disc list-inside">
              {automationEvidence.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This is not an integration problem. Work on the workflow trigger, filters and actions instead. Occasionally everything checks out and leads still do not arrive because of a platform incident on Meta&rsquo;s or HighLevel&rsquo;s side. If your checks all pass, look for any announced incident before you change working settings.
            </p>

            <h2 id="support-info" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What information should you collect before contacting support?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Support teams can help much faster when you send the evidence from your test. Collect:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {supportInfo.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#1A2236]">
                <strong>Security warning:</strong> Never share Facebook passwords or access tokens in a support ticket, chat or screenshot. Use test lead data rather than real customers&rsquo; details, and blur any real lead information that appears in screenshots. If someone needs access to your Meta business portfolio, give them the lowest role that lets them help, and remove it when the work is finished.
              </p>
            </div>

            <h2 id="prevent" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to prevent Facebook Lead Ads from stopping unexpectedly
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Most Facebook-to-GoHighLevel failures start with a change somebody made elsewhere: an admin left, a password changed, a form was duplicated. These habits catch problems before they cost you leads:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {preventHabits.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GoHighLevel does not document a native, continuous monitor that alerts you whenever Facebook lead delivery stops, beyond the expired-connection email. A routine test lead is therefore your most reliable check.
            </p>

            <h2 id="get-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When should you get help fixing your GoHighLevel integration?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Most single-Page setups can be fixed with the checklist above. Specialist help is worth considering when:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {helpTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL Scale Up works on GoHighLevel integrations, workflow automation and troubleshooting. If you would like help investigating your Facebook-to-GoHighLevel connection, see our{' '}
              <Link href="/services/integrations" className="text-[#0E9BF0] hover:underline">GoHighLevel integration help</Link>{' '}
              or{' '}
              <Link href="/contact" className="text-[#0E9BF0] hover:underline">book a free integration audit</Link>.{' '}
              If your challenge is the ads themselves rather than the lead delivery, our{' '}
              <Link href="/marketing/meta-ads" className="text-[#0E9BF0] hover:underline">Meta ads management service</Link>{' '}
              covers campaign strategy and tracking.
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

            <h2 id="takeaways" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Key takeaways
            </h2>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {keyTakeaways.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Sources</h3>
              <ul className="space-y-2 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still have Facebook leads that are not reaching GoHighLevel?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you trace it.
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
                <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Form Submitted Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-opportunity-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Opportunity Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/connect-zapier-to-gohighlevel" className="text-sm text-[#0E9BF0] hover:underline">Connect Zapier to GoHighLevel &rarr;</Link>
              </div>
            </div>

            <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-5 my-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
                  <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A2236]">Radhika Agrawal</div>
                  <div className="text-xs text-[#5C6880]">VP Growth and Marketing, GHL Scale Up</div>
                </div>
              </div>
              <p className="text-xs text-[#5C6880] leading-relaxed">
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre in December 2026. Menu labels and Meta&rsquo;s own interfaces change often, so confirm in your account before making changes. This article is general information, not legal advice.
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