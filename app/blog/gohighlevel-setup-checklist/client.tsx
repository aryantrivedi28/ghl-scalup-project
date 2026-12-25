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
    q: 'Does testing a GoHighLevel workflow send real emails and texts?',
    a: 'Yes. A workflow test carries out the actions it contains, so messages go out and records can be created or changed. Enrol only contacts whose inbox and phone belong to your team.',
  },
  {
    q: 'Can I launch a GoHighLevel account before SMS is approved?',
    a: 'Possibly, if the account does not depend on SMS. Switch off or hold the text steps, use another channel such as email or phone calls, and test that channel fully. Treat it as a conditional go, with a named owner and a date for retesting SMS. For US numbers, texts sent before registration can fail.',
  },
  {
    q: 'What does a properly built GoHighLevel account look like?',
    a: "In a properly built GoHighLevel account, a lead from any live source creates or updates the right contact, has a clear owner, gets a timely response and can be traced from source to outcome. Its workflows are named and published deliberately, a fallback catches leads that match no rule, and the client's team can use it without asking the builder.",
  },
  {
    q: 'Should the person who built the account also test it?',
    a: 'They should test first, but not last. A builder knows which fields to fill and which path to take, so they tend to avoid the mistakes a real lead makes. Ask someone who did not build it to run the final pass, using the written expected results.',
  },
  {
    q: 'When should I test a GoHighLevel account again?',
    a: 'Retest after any change to forms, routing, workflows, users, phone numbers, domains or connected accounts. Test the part that changed and everything that follows it. It is also sensible to send a test lead before a large campaign, or when a new salesperson joins the rotation.',
  },
];

export default function GHLSetupChecklistClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'why-not-tested',
      'before-you-start',
      'naming-test-contacts',
      'which-tests-essential',
      'setup-checklist',
      'send-test-lead',
      'check-contact',
      'check-opportunity',
      'assign-leads',
      'real-person-alert',
      'plumbing-example',
      'test-workflow',
      'emails-texts-arrive',
      'send-test-email',
      'test-sms',
      'test-bookings',
      'test-failure-cases',
      'repeat-contacts',
      'no-owner-lead',
      'reports-access',
      'setup-mistakes',
      'launch-checklist',
      'go-no-go',
      'clean-up',
      'watch-first-leads',
      'get-help',
      'faq',
      'launch-when-answered',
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
    { id: 'why-not-tested', title: 'Why a configured account is not a tested account' },
    { id: 'before-you-start', title: 'Before you start: contacts, expected results, log' },
    { id: 'naming-test-contacts', title: 'How to name and tag test contacts' },
    { id: 'which-tests-essential', title: 'Which tests are essential?' },
    { id: 'setup-checklist', title: 'Setup checklist: what to confirm before you test' },
    { id: 'send-test-lead', title: 'Send one test lead and follow it through' },
    { id: 'check-contact', title: 'Check the Contact, Fields and Source' },
    { id: 'check-opportunity', title: 'Check the Opportunity and Pipeline Stage' },
    { id: 'assign-leads', title: 'How to assign leads and verify ownership' },
    { id: 'real-person-alert', title: 'Did a real person get the alert?' },
    { id: 'plumbing-example', title: 'Example: one test lead through a plumbing company' },
    { id: 'test-workflow', title: 'How to test a workflow before launch' },
    { id: 'emails-texts-arrive', title: 'Check that emails and texts really arrive' },
    { id: 'send-test-email', title: 'How to send a test email' },
    { id: 'test-sms', title: 'How to test SMS, replies and STOP handling' },
    { id: 'test-bookings', title: 'Test bookings, other sources and integrations' },
    { id: 'test-failure-cases', title: 'Test what happens when something goes wrong' },
    { id: 'repeat-contacts', title: 'Repeat contacts and repeat opportunities' },
    { id: 'no-owner-lead', title: 'The no-owner lead deserves its own test' },
    { id: 'reports-access', title: 'Check reports and user access before handover' },
    { id: 'setup-mistakes', title: 'Setup mistakes a test lead will reveal' },
    { id: 'launch-checklist', title: 'Final GoHighLevel Launch Checklist' },
    { id: 'go-no-go', title: 'Go, Conditional Go or No-Go' },
    { id: 'clean-up', title: 'Clean up test data safely' },
    { id: 'watch-first-leads', title: 'Watch the first real leads' },
    { id: 'get-help', title: 'When to get help' },
    { id: 'faq', title: 'Frequently asked questions' },
    { id: 'launch-when-answered', title: 'Launch when the lead gets answered' },
  ];

  const relationshipTable = [
    { rel: 'Lead source \u2192 Contact', means: "A source sends the person's details. Deduplication settings decide whether a new record is created or an existing one is updated.", cannot: 'That every submission creates a new contact' },
    { rel: 'Contact \u2192 Opportunity', means: 'A contact is a person. An opportunity is a deal in a pipeline.', cannot: 'That a new contact has a deal' },
    { rel: 'Trigger \u2192 Workflow', means: 'A trigger matches an event. Filters and re-entry settings decide who gets in.', cannot: 'That a saved workflow will enrol the right contact' },
    { rel: 'Owner \u2192 Alert', means: 'An assigned-user alert needs an owner and working notification settings.', cannot: 'That an assigned lead was noticed' },
    { rel: 'Sent \u2192 Seen', means: 'A message can be sent, or even delivered, without the person seeing it.', cannot: 'That "delivered" means read' },
    { rel: 'Source \u2192 Attribution', means: 'Contact Source and attribution are separate fields with separate rules.', cannot: 'That one being right makes the other right' },
  ];

  const testLogExampleTable = [
    { test: 'Quote form on a phone', expected: 'One new contact, owner set, alert within the agreed time', actual: 'As expected', evidence: 'Contact link, photo of alert, time received', passFail: 'Pass', owner: 'Name of tester' },
    { test: 'Quote form, no matching route', expected: 'Fallback person alerted', actual: 'No owner and no alert', evidence: 'Contact link, execution log screenshot', passFail: 'Fail', owner: 'Name of fixer' },
  ];

  const setupChecklistTable = [
    { setting: 'Business Profile', confirm: 'Legal and trading names, address, phone, email and website belong to this client', why: 'Old agency or previous-client details can end up in front of customers' },
    { setting: 'Time zone', confirm: 'Matches where the business operates', why: 'Workflows can run on the account time zone, so a wrong value sends messages at the wrong hour' },
    { setting: 'Currency', confirm: 'Correct if the account shows deal values or takes payments', why: 'Values and invoices look wrong otherwise' },
    { setting: 'Users and roles', confirm: 'Everyone who will handle leads has a login and the right permissions', why: 'A person without access cannot receive or answer a lead' },
    { setting: 'Notification settings', confirm: 'Each user has reviewed Settings \u2192 My Profile \u2192 Notifications and has a correct phone number and email', why: 'Alert channels are set per user' },
    { setting: 'Custom values', confirm: 'Each one contains this client\u2019s content', why: 'An empty or old value appears in live messages' },
    { setting: 'Custom fields', confirm: 'Each form question maps to the right field', why: 'Answers get lost, or land where nobody looks' },
    { setting: 'Contact Deduplication Preferences', confirm: 'Set to the rule the client agreed', why: 'Decides whether repeat leads update a record or create another' },
    { setting: 'Phone number, if used', confirm: 'Status checked under Settings \u2192 Phone System \u2192 Phone Numbers', why: 'An unregistered number may not be able to text' },
    { setting: 'Email domain', confirm: 'Shown as verified under Settings \u2192 Email Services \u2192 Dedicated Domain & IP', why: 'Affects whether email is authenticated' },
    { setting: 'Workflow status', confirm: 'Every workflow needed at launch is published, and old drafts are labelled or removed', why: 'Only published workflows run automatically' },
  ];

  const stageTable = [
    { stage: 'Submission', expected: 'Recorded from the live page', failure: 'Only the builder preview was tested', evidence: 'Page URL and time' },
    { stage: 'Contact', expected: 'One complete record', failure: 'Fields missing, or merged into an older contact', evidence: 'Contact link' },
    { stage: 'Source', expected: 'Agreed source and UTM values shown', failure: 'UTM values lost between pages', evidence: 'Activity screenshot' },
    { stage: 'Opportunity', expected: 'One card in the right pipeline and stage', failure: 'No card, or wrong stage', evidence: 'Opportunity link' },
    { stage: 'Owner', expected: 'Right person on both records', failure: 'Owner blank', evidence: 'Owner log' },
    { stage: 'Alert', expected: 'Confirmed by the recipient', failure: 'Step skipped, or notification switched off', evidence: 'Time received' },
    { stage: 'Follow-up', expected: 'Read on a real device', failure: 'Sent but not seen', evidence: 'Phone or inbox screenshot' },
  ];

  const testMethodTable = [
    { method: 'Test Workflow tool', verify: 'A trigger, a single action, or a test run of the whole workflow', limit: 'Does not replace a real submission through the live page' },
    { method: 'Live test submission', verify: 'The real trigger, enrolment and connected lead journey', limit: 'Needs safe test data and close monitoring' },
  ];

  const workflowSettingsTable = [
    { setting: 'Allow Re-entry', effect: 'When off, a contact can enter and complete the workflow only once. Your second test with the same contact will not run.' },
    { setting: 'Time Window', effect: 'Texts, emails and calls outside the window pause until the next available time. A late message may be correct behaviour.' },
    { setting: 'Timezone', effect: 'Steps can follow the account\u2019s time zone or the contact\u2019s.' },
    { setting: 'Stop on Response', effect: 'The workflow ends for a contact who replies to a message it sent.' },
  ];

  const evidenceTable = [
    { see: 'Workflow step completed', proves: 'The workflow ran the step', notProve: 'The message left the system or arrived' },
    { see: 'Sent', proves: 'The message was passed on for delivery', notProve: 'The carrier or mail server accepted it' },
    { see: 'Delivered (email)', proves: 'It reached the recipient\u2019s mail server', notProve: 'It is in the inbox' },
    { see: 'Seen on a real device', proves: 'The recipient can read it', notProve: 'The team can see a reply' },
    { see: 'Reply visible in Conversations', proves: 'Two-way contact works', notProve: 'Somebody will answer it' },
  ];

  const connectionTypeTable = [
    { type: 'Native GoHighLevel feature', examples: 'Forms, calendars, built-in connections', where: 'Inside the account: the record, its settings and the workflow logs' },
    { type: 'Third-party integration', examples: 'Zapier and other outside apps', where: 'The other tool\u2019s run history as well as GoHighLevel' },
    { type: 'Custom work', examples: 'Inbound webhooks and API connections', where: 'The sending system, the workflow and the developer\u2019s own logs' },
  ];

  const failureScenarioTable = [
    { scenario: 'Same person submits twice', how: 'Submit again with the same email and phone', expected: 'Contact and opportunity follow the client\u2019s duplicate rules. Follow-up does not restart unless intended.' },
    { scenario: 'No owner', how: 'Submit a lead that matches no routing rule', expected: 'A named fallback person is assigned or alerted' },
    { scenario: 'After-hours lead', how: 'Submit outside business hours', expected: 'Agreed response and timing rules apply' },
    { scenario: 'Lead replies', how: 'Reply to the first message', expected: 'Automation stops or continues as designed, and a person can see the reply' },
    { scenario: 'Lead opts out', how: 'Send STOP to the test SMS', expected: 'Further SMS follows the applicable opt-out rules' },
    { scenario: 'Missing details', how: 'Submit without the optional fields', expected: 'No blank names, and no broken branches' },
    { scenario: 'Second lead source', how: 'Submit through a different source', expected: 'Source and routing are correct without relying on the first test' },
  ];

  const mistakesTable = [
    { symptom: 'Submission exists, but no new contact', cause: 'It updated an existing contact', where: 'Deduplication settings, Sticky Contact', next: 'Search by email and phone, then retest with new details in a private window' },
    { symptom: 'Contact exists, but no opportunity', cause: 'No creation step ran, or a duplicate rule stopped it', where: 'Create Opportunity action, opportunity settings', next: 'Correct the step. If a deal should start automation, see why an opportunity workflow is not triggering.' },
    { symptom: 'Lead has no owner', cause: 'Routing did not cover this case', where: 'Assignment step and its branches', next: 'Add the missing route and a fallback person' },
    { symptom: 'Owner is set, but no alert', cause: 'Wrong user details, a disabled channel or Do Not Disturb', where: 'The user\u2019s profile and notification settings', next: 'Correct it, then send a new test lead' },
    { symptom: 'Workflow did not start', cause: 'Draft status, wrong form, filter or re-entry rule', where: 'Trigger, then Enrollment History', next: 'Work through the workflow not triggering guide' },
    { symptom: 'Email is not in the inbox', cause: 'Spam placement, or a domain that is not verified', where: 'Spam folder, sending domain', next: 'Check authentication first, then content and reputation' },
    { symptom: 'SMS fails or is filtered', cause: 'Error 30034 is an unregistered number. Error 30007 is a filtered message.', where: 'Message error in Conversations, Phone Numbers', next: 'Finish registration, or review the wording and consent' },
    { symptom: 'Attribution is blank or wrong', cause: 'UTM values lost between pages, or typed in a different case', where: 'Contact\u2019s Activity tab', next: 'Retest by submitting on the landing page itself' },
  ];

  const launchChecklist = [
    'Business details, time zone and custom values belong to this client',
    'Every user has logged in and can see the right records',
    'Every live lead source has been tested from its public page, ad or number',
    'Contact details, custom fields, tags and consent are recorded correctly',
    'Contact Source and attribution match the test plan',
    'Opportunities appear once, in the right pipeline and stage',
    'Contact owner and opportunity owner are correct for every route',
    'Every lead handler has personally confirmed receiving an alert',
    'Every launch workflow is published and every branch has been run',
    'The main follow-up message was seen on a real device, and a reply reached the team',
    'A repeat lead follows the agreed rules for contact, opportunity and follow-up',
    'A lead with no matching route reaches a named fallback person',
    'Opt-out, bookings, integrations and payments pass, where used',
    'Reports agree with the test log',
    'Test data is cleaned up, open issues have owners, and a named person has signed off',
  ];

  const goNoGoTable = [
    { decision: 'Go', when: 'Every essential test passed on the live path, and the evidence is recorded.' },
    { decision: 'Conditional go', when: 'Only a non-essential item is open. It has a named owner, a deadline and a workable alternative. Example: SMS approval is pending, while tested email and phone calls cover follow-up.' },
    { decision: 'No-go', when: 'A lead can be lost, assigned to the wrong person, left without a response or contacted without appropriate consent.' },
  ];

  const cleanUpSteps = [
    'Save the test log, screenshots and any record links you need.',
    'Remove test contacts from active workflows.',
    'Delete test appointments and opportunities.',
    'Filter contacts by the qa-test tag.',
    'Open the list and check every record.',
    'Delete only the contacts you have confirmed are tests.',
    'Remove copies from connected apps, spreadsheets and calendars.',
  ];

  const helpTriggers = [
    'leads repeatedly fail to reach the right person',
    'the workflow logic has grown too complicated to trace',
    'an integration loses data or puts it in the wrong field',
    'alerts are being skipped and nobody can see why',
    'the agency wants an independent review before handover',
  ];

  const sources = [
    'HighLevel Help Center: SubAccount Launchpad (modified 11 September 2026)',
    'HighLevel Help Center: Business Profile Settings (modified 16 November 2026)',
    'HighLevel Help Center: Sub-Account User Roles, Permissions and Assigned Data (modified 10 November 2026)',
    'HighLevel Help Center: Custom Notifications in a Sub-Account (modified 7 October 2026)',
    'HighLevel Help Center: Contact Deduplication Preferences (modified 7 April 2026)',
    'HighLevel Help Center: Sticky Contact in Forms, Surveys and Calendars (modified 7 October 2026)',
    'HighLevel Help Center: Source Field in Forms and Surveys (modified 8 September 2026)',
    'HighLevel Help Center: Understanding Attribution Source (modified 26 August 2026)',
    'HighLevel Help Center: Automating Opportunities (modified 30 November 2026)',
    'HighLevel Help Center: Workflow Action: Create Opportunity (modified 18 March 2025)',
    'HighLevel Help Center: Multiple Opportunities for the Same Person in the Same Pipeline (modified 1 September 2025)',
    'HighLevel Help Center: Workflow Action: Assign To User (modified 15 December 2026)',
    'HighLevel Help Center: Decouple Owners for Contacts and Opportunities (modified 26 May 2025)',
    'HighLevel Help Center: Workflow Action: Internal Notification (modified 4 December 2026)',
    'HighLevel Help Center: Getting Started with Workflows (modified 27 August 2026)',
    'HighLevel Help Center: Test Workflow (modified 9 November 2026)',
    'HighLevel Help Center: Workflow Settings Overview (modified 14 October 2026)',
    'HighLevel Help Center: Workflow Trigger: Inbound Webhook (modified 26 November 2026)',
    'HighLevel Help Center: Add a Domain and Verify DNS Records (modified 30 June 2026)',
    'HighLevel Help Center: What Email Deliverability Stats Should I Look For? (modified 29 May 2026)',
    'HighLevel Help Center: Troubleshooting SMS Delivery (modified 19 November 2026)',
    'HighLevel Help Center: Updated Messaging Guidelines for the U.S. and Canada (modified 11 August 2026)',
    'HighLevel Help Center: Configure SMS Compliance Settings (modified 1 September 2026)',
    'HighLevel Help Center: LC Phone System Error Code and Warning Dictionary (modified 19 November 2026)',
    'HighLevel Help Center: Missed Call Text Back (modified 7 September 2026)',
    'HighLevel Help Center: Troubleshooting Tool for Calendar (modified 11 February 2026)',
    'HighLevel Help Center: Calendar Appointment Notifications (modified 14 October 2026)',
    'HighLevel Help Center: Connect Stripe (modified 18 August 2026)',
    'HighLevel Help Center: Reporting FAQs (modified 20 November 2026)',
    'HighLevel Help Center: Restore Deleted Contacts or Undo Bulk Deletes (modified 22 September 2026)',
    'HighLevel Help Center: How to Delete Contacts and Their Data (modified 13 June 2025)',
    'HighLevel Help Center: Deleting and Restoring Opportunities and Pipelines (modified 29 January 2026)',
    'Google: Email sender guidelines',
    'Zapier: How to troubleshoot errors in Zap workflows (updated 8 December 2026)',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your launch checklist.</p>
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
          <span className="text-[#1A2236] font-medium">GoHighLevel Setup Checklist</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Checklist</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Setup</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            GoHighLevel Setup Checklist: What to Test in a New Client Account Before the First Lead Arrives
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 24 December 2026</span> &middot; HighLevel documentation checked on 24 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Before you launch a client account, use this GoHighLevel setup checklist to send a test lead through every live lead source. Confirm that each one creates or updates the right contact, enters the intended pipeline, gets the right owner, starts the right automation, alerts a real person and receives the expected follow-up. Then test a repeat lead, a lead with no owner and an opt-out. Launch only when every essential test passes and you have the evidence.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/book-a-call"
              className="group inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all hover:shadow-lg hover:scale-105"
            >
              <Rocket className="w-4 h-4" />
              Book a Free Strategy Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#launch-checklist"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the Launch Checklist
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
                  <div className="text-xs text-white/50">VP Growth &amp; Marketing</div>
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
                  src="/blog/gohighlevel-test-lead-journey.png"
                  alt="Test lead moving from form to contact, opportunity, owner, alert and reply"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Test lead moving from form to contact, opportunity, owner, alert and reply</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              That is a different job from checking settings one by one. An account is not ready because its settings have been configured. It is ready when a test lead can travel through the whole system and somebody answers it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide is for agencies launching client sub-accounts, the implementers and virtual assistants who build them, the operations managers who approve them, and business owners checking work they have paid for. It assumes the build is finished. Think of it as the last stage of your{' '}
              <Link href="/blog/gohighlevel-client-onboarding-va-vs-white-label" className="text-[#0E9BF0] hover:underline">GoHighLevel onboarding checklist</Link>: the account is built and connected, and you now need proof that it works.
            </p>

            <h2 id="why-not-tested" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why a Configured GoHighLevel Account Is Not a Tested Account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Configuration means each setting has been filled in. Testing means a lead has moved from one setting to the next and arrived where it should. Most launch problems sit in the gaps between two parts that each look correct on their own.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A pre-launch test of a GoHighLevel client account is a controlled check, using test contacts, that each live lead source creates the right record, reaches the right person and starts the right follow-up.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The setup screens cannot tell you this. HighLevel, the company behind GoHighLevel, provides an onboarding workspace called LaunchPad that marks actions complete &ldquo;once the underlying setup is finished&rdquo;. That is useful for tracking a build. It does not say that a lead got through.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Each link in the chain needs its own proof:</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Relationship</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it means</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you cannot assume</th>
                  </tr>
                </thead>
                <tbody>
                  {relationshipTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.rel}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.means}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cannot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The failure to worry about most is the silent lead: a lead that enters the account, looks normal on screen and gets no effective follow-up. Nothing turns red. The form worked, the contact exists and the workflow carried on. The only thing missing is a person who knows about it.
            </p>

            <h2 id="before-you-start" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Before You Start: Test Contacts, Expected Results and a Test Log
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Prepare three things before the first submission: test contacts you control, a written expected result for every test, and a log to record what happened. If you decide what &ldquo;correct&rdquo; looks like after seeing the result, almost anything will look like a pass.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">A few ground rules keep the process safe:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Hold live traffic.</strong> Keep ads and other campaigns paused until sign-off. Tell whoever manages the ads that test submissions are coming, because tracking on the page may count them as conversions.</li>
              <li><strong className="text-[#1A2236]">Warn the client&rsquo;s team.</strong> Alerts will arrive during testing. Staff need to know which ones are tests, and that you want them to confirm receipt.</li>
              <li><strong className="text-[#1A2236]">Bring in a second tester.</strong> The person who built the account can test first. Someone else should run the final pass.</li>
              <li><strong className="text-[#1A2236]">Finish the template checks first.</strong> If the account was built from a snapshot,{' '}
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-[#0E9BF0] hover:underline">test the snapshot first</Link>{' '}
                in a separate sub-account. This guide starts after that, in the client&rsquo;s real account.
              </li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Then test in the order a lead travels: foundation, submission, contact, opportunity, owner, alert, workflow and message. Run the failure cases last, once the normal path works.
            </p>

            <h2 id="naming-test-contacts" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Name and Tag Test Contacts
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Give every test contact a name nobody could mistake for a customer, such as ZZ TEST 01 Form or ZZ TEST 02 Repeat. The prefix sorts them together and the ending tells you which test created them. Add a tag such as qa-test to each one as soon as it appears, and exclude that tag from normal marketing campaigns. Use only inboxes and phone numbers your team controls.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Plan your phone numbers with care. Email aliases make it easy to create many addresses, but if several test contacts share one phone number, a phone match may update an existing contact instead of creating the new one you expected. When a test depends on a separate contact, use a separate email address and a separate phone number.
            </p>

            <h2 id="which-tests-essential" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which Tests Are Essential?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Some tests apply to every client account. Others matter only if the account uses that feature, so mark the rest &ldquo;not applicable&rdquo; rather than leaving them blank.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-2">Essential for every account</div>
                <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                  <li>Account foundation and user access</li>
                  <li>Every live lead source</li>
                  <li>Contact creation and correct ownership</li>
                  <li>Alerts that reach a person</li>
                  <li>Published workflows</li>
                  <li>The main follow-up channel</li>
                  <li>Repeat lead and no-owner lead</li>
                  <li>Final sign-off</li>
                </ul>
              </div>
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-2">Only if the account uses it</div>
                <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                  <li>Pipeline automation</li>
                  <li>Calendars</li>
                  <li>SMS and calls</li>
                  <li>Integrations and payments</li>
                  <li>Ads</li>
                  <li>AI agents</li>
                  <li>Custom dashboards</li>
                </ul>
              </div>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Record each test in a log like this one. The two rows are sample entries.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Actual result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pass/Fail</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Owner</th>
                  </tr>
                </thead>
                <tbody>
                  {testLogExampleTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.test}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.expected}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.actual}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.passFail}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.owner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="setup-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel Setup Checklist: What to Confirm Before You Send a Test Lead
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before sending a test lead, confirm the business profile, users, notification settings, custom data, deduplication rules, phone number, sending domain and workflow status. These are simple to check, and a mistake in any of them can make a later test fail for a misleading reason.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is a review of a finished GoHighLevel sub-account setup, not a build tutorial. If pieces are still missing,{' '}
              <Link href="/blog/how-to-use-gohighlevel" className="text-[#0E9BF0] hover:underline">build the basics in GoHighLevel</Link>{' '}
              first and come back.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Setting</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to confirm</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {setupChecklistTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.setting}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.confirm}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Reading the custom values list is not enough. Send yourself one real message that uses them and read it as a customer would.
            </p>

            <h2 id="send-test-lead" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Send One Test Lead and Follow It Through the Account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Submit one test lead through the live page, then open every record it touches: contact, opportunity, owner, alert and message. Compare each with the result you wrote down. Good GoHighLevel lead management depends on every handover working, so do not stop at &ldquo;the contact appeared&rdquo;.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              This table shows what to look for at each stage. The sections below explain how to check it.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Stage</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected result</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Common failure</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence to save</th>
                  </tr>
                </thead>
                <tbody>
                  {stageTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.stage}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.expected}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.failure}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 id="check-contact" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Check the Contact, Fields and Source</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              Open the live page in a private browser window and submit it as a customer would. Then repeat the test on a phone. Do not rely on the form builder preview, because it does not test the published page, its embed or its tracking.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">On the contact record, check that:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the contact exists and shows the details you typed</li>
              <li>every custom field is filled, including dropdowns and checkboxes</li>
              <li>the expected tags are present</li>
              <li>consent is recorded in the way the client&rsquo;s process requires</li>
              <li>Contact Source shows the agreed value</li>
              <li>attribution and UTM values appear as expected</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              If no new contact appears, do not assume the form failed. The submission may have updated an existing record, for one of two reasons:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Sticky Contact.</strong> HighLevel can use data stored in the browser to remember a visitor. HighLevel advises against using it where several customers share one device, because a later submission can update the wrong contact. Your own test browser is a shared device in the same sense.</li>
              <li><strong className="text-[#1A2236]">Deduplication.</strong> When duplicate contacts are not allowed, a submission with a matching email or phone number updates the existing contact. When duplicates are allowed, a separate record can be created.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A fresh private window, a new email address and a new phone number rule out both. To test attribution, add your own UTM values to the page address, then submit on that same page. HighLevel shows attribution under the Activity tab of the contact record.
            </p>

            <h3 id="check-opportunity" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Check the Opportunity and Pipeline Stage</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A contact is a person. An opportunity is a deal attached to a pipeline. A new contact does not prove that an opportunity exists, because an opportunity needs its own creation step, such as a workflow action.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Open Opportunities, find the card and check the pipeline, stage, linked contact, value, status, source and owner. Pay attention to anything left blank in the Create Opportunity action, because blanks have defaults. A blank stage uses the first stage in the pipeline, a blank value becomes 0 and a blank source stays empty. HighLevel treats these as defaults rather than errors, so an incomplete action can look like a working one.
            </p>

            <h2 id="assign-leads" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Assign Leads in GoHighLevel and Verify Ownership
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Leads are usually assigned with the Assign To User workflow action, which can give every lead to one person or split leads between several. To verify it, check two fields: the contact owner and the opportunity owner.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              They are not always the same person. A new opportunity takes the contact owner by default, but an account setting allows different owners for a contact and its opportunities. If your GoHighLevel lead generation workflow setup creates the opportunity before it assigns the contact, check carefully that both records end up with an owner.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Three details are easy to miss:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">One lead cannot prove a rotation.</strong> Send enough new test leads to complete at least one full cycle. HighLevel&rsquo;s own example of an uneven split gives three leads to one user, three to a second and one to a third, so a full cycle takes seven leads.</li>
              <li><strong className="text-[#1A2236]">Use new contacts for each one.</strong> If &ldquo;Only Apply to Unassigned Contacts&rdquo; is on, a contact who already has an owner keeps that owner and tells you nothing about the split.</li>
              <li><strong className="text-[#1A2236]">If that option is off, repeat leads can change hands.</strong> HighLevel says a previously assigned contact may be reassigned when the workflow fires again. Decide whether the client wants that.</li>
            </ul>

            <h2 id="real-person-alert" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Did a Real Person Get the Alert?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The only reliable answer comes from the person. Ask the intended recipient to confirm that the alert appeared, on which device and at what time. An assigned lead can still go unnoticed, and the workflow log may not make that obvious.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Two documented behaviours explain why:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">The alert step can be skipped without stopping the workflow.</strong> When an Internal Notification is set to go to the assigned user and there is no assigned user, HighLevel says &ldquo;that step is skipped and the workflow continues&rdquo;.</li>
              <li><strong className="text-[#1A2236]">Some users are not told about unassigned leads at all.</strong> Users with Only Assigned Data enabled &ldquo;do not receive supported notifications for unassigned leads&rdquo;.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Put those together and you have the silent lead. Routing misses a lead, so it has no owner. The assigned-user alert is skipped. Sales users restricted to their own data hear nothing. The workflow finishes, and everything looks fine. HighLevel documents each behaviour separately. The combined effect is our reading of the two, and it is why the no-owner test matters.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">To test alerts properly:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Send a test lead that should go to a named person.</li>
              <li>Ask that person to say what arrived, where and when. Do not prompt them with the answer.</li>
              <li>Repeat for every person who can receive leads.</li>
              <li>Check every channel the client relies on, such as the mobile app, email or SMS.</li>
              <li>Send one lead that matches no routing rule and see who, if anyone, is told.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If alerts fail, check three things. First, assignment should run before the notification step. Second, an unmatched lead should go to a named fallback person, not to &ldquo;assigned user&rdquo;. Third, the user&rsquo;s own details and settings should be right. HighLevel notes that a user&rsquo;s Do Not Disturb setting is a common reason a notification runs but does not arrive.
            </p>

            <h2 id="plumbing-example" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Example: One Test Lead Through a Plumbing Company&rsquo;s Account
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4 italic">
              This is a hypothetical example, not a GHL Scale Up client story.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A plumbing company has one quote form, one pipeline and two sales reps. Leak repairs go to Rep A. Water heater jobs go to Rep B.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Test 1: the normal path</strong></p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>The tester submits the live quote form on a phone as ZZ TEST 01 Form and chooses &ldquo;Leak repair&rdquo;.</li>
              <li>One contact appears, with the correct name, email and phone number.</li>
              <li>The Service Type field shows &ldquo;Leak repair&rdquo;.</li>
              <li>Contact Source shows &ldquo;Website Quote&rdquo;.</li>
              <li>One opportunity appears in the New Lead stage, linked to that contact.</li>
              <li>Rep A is the owner of both the contact and the opportunity.</li>
              <li>Rep A confirms that an app alert arrived, without being told what to look for.</li>
              <li>The workflow&rsquo;s execution log shows the assignment, alert, text and email steps as completed.</li>
              <li>The tester reads the text on a real phone and finds the email in a real inbox.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              It would be easy to launch here. The tester sends a second lead instead.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Test 2: the second route</strong></p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>ZZ TEST 02 Form submits the same form with a different email and phone number, and chooses &ldquo;Water heater&rdquo;.</li>
              <li>The contact and opportunity appear, but neither has an owner. Nobody receives an alert.</li>
              <li>The log shows why. The routing step had a branch for leak repairs and nothing for water heaters, because Rep B was never added to it. With no owner, the assigned-user alert was skipped and the workflow carried on.</li>
              <li>The team adds the missing branch for Rep B. They also add a fallback that alerts the office manager when no route matches.</li>
              <li>They repeat every test from the ownership step onwards, for both reps and for a lead that matches neither route.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The first lead proved that one path worked. The second found the problem a customer would otherwise have found.
            </p>

            <h2 id="test-workflow" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Test a Workflow in GoHighLevel Before Launch
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test a GoHighLevel workflow in two passes. Use the Test Workflow feature to check individual steps, then publish the workflow and start it with a real submission from a new test contact. The first pass finds configuration errors. Only the second shows that the live trigger, enrolment and follow-up work together.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test method</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it helps verify</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Limitation</th>
                  </tr>
                </thead>
                <tbody>
                  {testMethodTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.method}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Warning: test actions are real.</strong> HighLevel states that &ldquo;tests execute real actions&rdquo;. A Send Email test sends an email, and a Create Opportunity test creates a record. Use only contacts, inboxes and phones you control, and never test on a real prospect.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              When we checked HighLevel&rsquo;s documentation, the new Test Workflow feature had to be switched on under Agency View &rarr; Settings &rarr; Labs. The help page does not explain how wait steps behave during a test run, so check waits in a live run instead.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">For the live test:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Confirm the workflow is published. A draft can look finished and still do nothing.</li>
              <li>Read the trigger and its filters. Check that it points at the form that is on the live page, not at an older copy.</li>
              <li>Submit the live form with a new contact. HighLevel recommends a contact that has not entered the workflow before.</li>
              <li>Confirm the right contact enrolled. Then follow each step. This guide shows how to{' '}
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">read Enrollment History and Execution Logs</Link>.
              </li>
              <li>Send one contact down each if/else branch, including the path for contacts who match nothing.</li>
              <li>Look for skipped steps, not only failed ones. A skipped alert is a failed test.</li>
              <li>Check what ends the workflow, such as a reply or a booking.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Four workflow settings explain many confusing results:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Setting</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Effect on your test</th>
                  </tr>
                </thead>
                <tbody>
                  {workflowSettingsTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.setting}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If nothing enrols at all, work through{' '}
              <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">why a form submission does not start the workflow</Link>.
            </p>

            <h2 id="emails-texts-arrive" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Check That Emails and Texts Really Arrive
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A message has arrived when a person can see it on their own device. &ldquo;Completed&rdquo;, &ldquo;sent&rdquo; and &ldquo;delivered&rdquo; are useful clues, but each one describes an earlier point in the journey.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you see</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it proves</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it does not prove</th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.see}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.proves}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.notProve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="send-test-email" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Send a Test Email in GoHighLevel
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test the email your workflow really sends, not only a preview from the template editor. A preview shows the design. The workflow email also tests the sender, the custom values and the delivery route.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Check that the sending domain is verified. HighLevel lists SPF, DKIM, CNAME, MX and DMARC records to add for a dedicated domain.</li>
              <li>Trigger the live workflow with test contacts at Gmail, Outlook and one business mailbox.</li>
              <li>Find each email. Record whether it was in the inbox, the promotions tab or spam.</li>
              <li>Check the sender name, address and subject. Look for blank values.</li>
              <li>Click every link, including unsubscribe.</li>
              <li>Reply. Confirm that the reply arrives where the team actually works.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel is clear about the limit of the delivered status: it means the email &ldquo;made it to the recipient&rsquo;s mail server &mdash; not the inbox&rdquo;. Google also requires SPF or DKIM from everyone who sends to Gmail accounts, with stricter rules for bulk senders. Authentication helps, but nobody can promise inbox placement.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two problems look alike here. If a GoHighLevel email is not sending at all, start with the workflow log, the sending domain and the contact&rsquo;s Do Not Disturb status. If it sends but lands in the wrong folder, follow the guide to{' '}
              <Link href="/blog/gohighlevel-email-deliverability" className="text-[#0E9BF0] hover:underline">GoHighLevel emails going to spam</Link>.
            </p>

            <h2 id="test-sms" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              How to Test SMS, Replies and STOP Handling
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send the real first text to a phone you control, reply to it, then opt out from a separate test contact. Check each result on the handset and in Conversations.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Check the number.</strong> Phone Numbers can show labels such as A2P Verified, A2P In Progress or A2P Rejected.</li>
              <li><strong className="text-[#1A2236]">Trigger the workflow text and read it on the phone.</strong> Check the sender, the wording and the links.</li>
              <li><strong className="text-[#1A2236]">Read the opt-out wording.</strong> Sender and opt-out text is on by default in new sub-accounts and off in existing ones, so check what this account really sends.</li>
              <li><strong className="text-[#1A2236]">Reply with a normal question.</strong> Confirm that it appears in Conversations and that a person notices it.</li>
              <li><strong className="text-[#1A2236]">Send STOP last, from a separate phone.</strong> Further texts to that number should be blocked, which would spoil any later test. An attempt to text someone who has opted out can return error 21610.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Registration depends on country. HighLevel says A2P registration is mandatory for messages within and between the United States, Canada and Puerto Rico, with different conditions for Canada-to-Canada messages that depend on when the number was bought. Unregistered traffic can fail with error 30034. These are not worldwide rules. Our guide to{' '}
              <Link href="/blog/what-is-a2p-10dlc" className="text-[#0E9BF0] hover:underline">A2P 10DLC registration</Link>{' '}
              covers the US process. Elsewhere, check local requirements, and take legal advice on consent in the client&rsquo;s market.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If SMS is not approved yet, choose another follow-up channel before launch and test that one fully.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the client uses missed call text back, place a real call and let it ring out. The test message in the settings panel shows how the text will look. It does not prove that a missed call will trigger it.
            </p>

            <h2 id="test-bookings" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test Bookings, Other Lead Sources and Integrations
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test only what the account uses, but test each one separately. A working form says nothing about the chat widget, the booking page, a connected app or the phone line, because each reaches the CRM by its own route.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Calendars and Bookings</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Make a GoHighLevel test booking from the public link in a private window. Check that:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the available times are right, and shown in the right time zone</li>
              <li>the appointment belongs to the right person</li>
              <li>the event appears in the connected external calendar</li>
              <li>one confirmation and one set of reminders arrive</li>
              <li>rescheduling and cancelling work, and send the right messages</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If expected times are missing, HighLevel&rsquo;s Troubleshoot Calendar tool shows why a slot is unavailable. Watch for doubles. Calendars have their own confirmations and reminders, and workflows can send them too. If both are on, the customer may get two of everything. Our reminder guide explains how to{' '}
              <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-[#0E9BF0] hover:underline">check reminders reach the right contact</Link>.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Other Lead Sources</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              List every place a lead can come from, then send at least one test through each: forms, surveys, funnels, chat widgets, phone calls, Facebook Lead Ads and connected apps. For each one, repeat the checks on contact, source, owner and alert. Facebook Lead Ads have their own connection, permissions and field mapping. Use the separate guide to{' '}
              <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-[#0E9BF0] hover:underline">trace a Facebook test lead</Link>.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Integrations and Payments</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              First work out what kind of connection you are testing, because that tells you where errors will show:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Type</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Examples</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to look for errors</th>
                  </tr>
                </thead>
                <tbody>
                  {connectionTypeTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.type}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.examples}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Send one record through and compare it field by field. Then send it again to see whether you get an unwanted copy. Check that the connection uses the client&rsquo;s account, not the builder&rsquo;s personal login. In Zapier, a 401 error usually points to an expired connection and a 403 to missing permissions.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For Stripe, test and live settings are separate. A successful test payment does not prove that the live connection is ready. Confirm that checkout is in the live environment before launch, and agree with the client how the first live payment will be verified.
            </p>

            <h2 id="test-failure-cases" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test What Happens When Something Goes Wrong
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One good lead proves one path. Real leads submit twice, arrive at midnight, skip questions and reply with something unexpected. Run these cases after the normal path passes, and judge each result against what the client agreed, because there is no single correct behaviour for every account.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Failure scenario</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How to test</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected behaviour</th>
                  </tr>
                </thead>
                <tbody>
                  {failureScenarioTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.scenario}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.how}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.expected}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="repeat-contacts" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Repeat Contacts and Repeat Opportunities Are Separate Tests
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              When the same person submits twice, up to four separate rules decide what happens:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Contact deduplication decides whether the contact is updated or duplicated.</li>
              <li>The Duplicate Opportunity option in the Create Opportunity action decides whether that step makes another deal for the same contact.</li>
              <li>The account setting under Settings &rarr; Objects &rarr; Opportunities decides whether one contact can have several opportunities in the same pipeline.</li>
              <li><Link href="/blog/gohighlevel-workflow-reentry" className="text-[#0E9BF0] hover:underline">Workflow re-entry settings</Link> decide whether the follow-up runs again.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              So a returning customer with a new project might correctly update one contact and still get no new deal and no reply. Check all three outcomes: contact, opportunity and follow-up. HighLevel&rsquo;s pages do not clearly say how the duplicate check behaves across different pipelines. If the client uses more than one, test a repeat lead in each.
            </p>

            <h2 id="no-owner-lead" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              The No-Owner Lead Deserves Its Own Test
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This is the case most likely to fail quietly. As explained above, an assigned-user alert can be skipped while the workflow continues, so the log can show a finished run for a lead nobody knows about. Submit a lead that fits no rule: an unlisted service, a ZIP code outside the area, or a blank optional field that routing depends on. It passes only if a named person is told. If nobody can say who that person is, the client has a decision to make before launch.
            </p>

            <h2 id="reports-access" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Check Reports and User Access Before Handover
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Before handover, confirm that the reports agree with your test log and that each user can see what they need. You know exactly how many test leads you sent and where they came from, which makes this the easiest time to check the numbers.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Compare the log with:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Contact Source, first attribution and latest attribution</li>
              <li>the number of opportunities and the stage of each</li>
              <li>the owner of each record</li>
              <li>the number of appointments, if calendars are used</li>
              <li>any dashboard the client will rely on</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Available reports and widgets vary between accounts, so check the ones this client will actually open. Contact Source and attribution are different things. A form&rsquo;s Source field sets Contact Source. HighLevel treats it as separate from first attribution, latest attribution and utm_source, and a source value in the page address can override the form&rsquo;s own value for that submission.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Attribution has its own rules:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>First attribution does not change. Latest attribution changes with the last recorded interaction.</li>
              <li>UTM values are case-sensitive, so &ldquo;Facebook&rdquo; and &ldquo;facebook&rdquo; are not the same.</li>
              <li>UTM data can be lost if the visitor moves to another page before submitting.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If two people see different numbers, compare their time zones before you look for a fault. HighLevel lists this as one cause of reporting mismatches. Test access as the user, not as an admin. Log in as each role, or sit with the person while they do it. Ask them to find a test lead, reply to it and move its opportunity. An admin login hides permission problems.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Then hand over a short written record that covers:</p>
            <ul className="space-y-1.5 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li>live lead sources and the workflow each one starts</li>
              <li>who receives which leads, and who the fallback person is</li>
              <li>connected accounts and who owns them</li>
              <li>open issues, with names and dates</li>
              <li>the completed test log</li>
              <li>who to contact when something breaks</li>
            </ul>

            <h2 id="setup-mistakes" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel Setup Mistakes a Test Lead Will Reveal
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Most GoHighLevel setup mistakes show up as something missing: no contact, no deal, no owner, no alert or no message. Find the last step that worked, then check the settings between it and the first step that did not.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Symptom</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Likely cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to look</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {mistakesTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.symptom}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="launch-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Final GoHighLevel Launch Checklist: Go, Conditional Go or No-Go
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An account is ready to launch when every essential test has passed on the live path and the evidence is saved. Use this GoHighLevel launch checklist as the final sign-off. Any CRM go-live checklist should end the same way: with a decision, a name and a date.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Mark anything the account does not use as &ldquo;N/A&rdquo;.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {launchChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="go-no-go" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Go, Conditional Go or No-Go: How to Decide
            </h2>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Decision</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">When it applies</th>
                  </tr>
                </thead>
                <tbody>
                  {goNoGoTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.decision}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              After any fix, repeat the failed test and every later test it could affect. A change to routing, for example, means testing ownership, alerts and follow-up again.
            </p>

            <h2 id="clean-up" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Clean Up Test Data Safely
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Clean up after sign-off evidence is saved, and treat every deletion as permanent.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              {cleanUpSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Never filter by name alone. A real customer can have &ldquo;Test&rdquo; in their name or company.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Why treat it as permanent? HighLevel&rsquo;s own pages disagree. One says a restored contact comes back with associated data such as opportunities, conversations and appointments. Another says restoring a contact will not recover its associated data. A third says opportunities linked to deleted contacts cannot be restored. In HIPAA-compliant accounts, deleted contacts cannot be restored at all.
            </p>

            <h2 id="watch-first-leads" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Watch the First Real Leads
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Testing lowers the risk but does not remove it. Once traffic is live, open the first real leads by hand and follow each one from source to response. Confirm that a person replied, not only that a workflow ran. Agree with the client how many leads to check, or for how long. The right amount depends on lead volume, the number of sources and what a missed lead would cost the business.
            </p>

            <h2 id="get-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When to Get Help With GoHighLevel Setup and Testing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You can run this whole process yourself. Outside help makes sense when tests keep failing without a clear cause, or when nobody is available to check the work except the person who built it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">It is worth asking for another pair of eyes when:</p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {helpTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Match the help to the problem. If one automation or routing rule keeps failing, <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">workflow testing and QA</Link>{' '}
              is the closest fit. If the foundations are incomplete, look at <Link href="/services/crm-setup" className="text-[#0E9BF0] hover:underline">GoHighLevel CRM setup and implementation</Link>. If the account already handles real leads, you need to{' '}
              <Link href="/blog/gohighlevel-account-audit" className="text-[#0E9BF0] hover:underline">audit an account already in use</Link>{' '}
              instead. If somebody left the build half finished, start with{' '}
              <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-[#0E9BF0] hover:underline">how to take over an unfinished GoHighLevel setup</Link>.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Want a second team to check the account before leads arrive?{' '}
              <Link href="/book-a-call" className="text-[#0E9BF0] hover:underline">Book a free strategy call</Link>{' '}
              and bring your test log.
            </p>

            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-6">
              Frequently Asked Questions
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

            <h2 id="launch-when-answered" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Launch When the Lead Gets Answered
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel setup checklist is finished when a lead gets answered, not when every setting has been checked off. Send a test lead through each live source, follow it to a real person, then try the cases most likely to break: the repeat lead, the lead with no owner and the reply nobody expected.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Write down what you saw. Fix what failed, repeat the tests it affects, and make a clear go, conditional go or no-go decision. Then watch the first real leads yourself.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-2">Sources</h3>
              <p className="text-xs text-[#5C6880] italic mb-3">
                All pages were checked on 24 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account.
              </p>
              <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Want a second team to check the account before leads arrive?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Book a free strategy call and bring your test log.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Book a Free Strategy Call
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
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-sm text-[#0E9BF0] hover:underline">Test a GoHighLevel Snapshot &rarr;</Link>
                <Link href="/blog/test-gohighlevel-appointment-reminders" className="text-sm text-[#0E9BF0] hover:underline">Test Appointment Reminders &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-form-submitted-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Form Submitted Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-opportunity-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Opportunity Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-email-deliverability" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Email Deliverability &rarr;</Link>
                <Link href="/blog/what-is-a2p-10dlc" className="text-sm text-[#0E9BF0] hover:underline">What is A2P 10DLC &rarr;</Link>
                <Link href="/blog/facebook-lead-ads-not-showing-in-gohighlevel" className="text-sm text-[#0E9BF0] hover:underline">Facebook Lead Ads Not Showing &rarr;</Link>
                <Link href="/blog/gohighlevel-account-audit" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Account Audit &rarr;</Link>
                <Link href="/blog/take-over-unfinished-gohighlevel-setup" className="text-sm text-[#0E9BF0] hover:underline">Take Over an Unfinished Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-client-onboarding-va-vs-white-label" className="text-sm text-[#0E9BF0] hover:underline">Client Onboarding: VA vs White-Label &rarr;</Link>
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
                HighLevel documentation checked on 24 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account. This article is general information, not legal advice.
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