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

export default function TestGHLAppointmentRemindersClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-proves',
      'before-test',
      'both-systems',
      'safe-test-contact',
      'run-test',
      'no-wait-24',
      'confirm-appointment',
      'check-recipients',
      'confirm-workflow',
      'check-timezone',
      'prove-delivery',
      'reschedule-cancel',
      'troubleshooting',
      'qa-checklist',
      'cleanup',
      'get-help',
      'docs',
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
    { id: 'what-proves', title: 'What a test booking proves (and what it doesn\u2019t)' },
    { id: 'before-test', title: 'Before you test: find where your reminders come from' },
    { id: 'both-systems', title: 'When both systems are active' },
    { id: 'safe-test-contact', title: 'Set up a safe test contact' },
    { id: 'run-test', title: 'Run the test booking the way customers book' },
    { id: 'no-wait-24', title: 'Test a reminder without waiting 24 hours' },
    { id: 'confirm-appointment', title: 'Confirm the appointment is attached to the right contact' },
    { id: 'check-recipients', title: 'Check which email and phone each reminder will use' },
    { id: 'confirm-workflow', title: 'Confirm the right workflow enrolled the right contact' },
    { id: 'check-timezone', title: 'Check reminder timing and time zones' },
    { id: 'prove-delivery', title: 'Prove the message was sent, accepted and received' },
    { id: 'reschedule-cancel', title: 'Test the reschedule, cancel and no-show paths' },
    { id: 'troubleshooting', title: 'Troubleshooting: wrong person, late, or never arrives' },
    { id: 'qa-checklist', title: 'Appointment reminder QA checklist' },
    { id: 'cleanup', title: 'Clean up after testing' },
    { id: 'get-help', title: 'When to get help with booking and reminder setup' },
    { id: 'docs', title: 'HighLevel documentation referenced' },
  ];

  const chainRows = [
    { link: '1. Booking', means: 'The appointment exists on the right calendar at the right time', confirm: 'Calendar view and appointment details' },
    { link: '2. Contact', means: 'The appointment is attached to the intended contact record', confirm: 'Appointment details and the contact\u2019s Appointments tab' },
    { link: '3. Automation', means: 'The calendar notification or workflow responsible for the reminder fired for that contact', confirm: 'Notifications tab, Enrollment History, Execution Logs' },
    { link: '4. Recipient', means: 'The message is addressed to the right email address and phone number', confirm: 'Notification recipient settings and message action settings' },
    { link: '5. Delivery', means: 'The message was accepted by the receiving provider and reached the intended person', confirm: 'Conversations, Email Statistics, the test inbox and test phone' },
  ];

  const inventoryRows = [
    { message: 'Booking confirmation' },
    { message: 'Reminder 1' },
    { message: 'Reminder 2' },
    { message: 'Reschedule notice' },
    { message: 'Cancellation notice' },
    { message: 'No-show follow-up' },
    { message: 'Internal staff alert' },
  ];

  const publicVsStaffRows = [
    { aspect: 'Who chooses the contact', pub: 'The customer, through the form (subject to deduplication and Sticky Contact)', staff: 'The staff member, in the booking modal' },
    { aspect: 'Customer Booked Appointment trigger', pub: 'Fires', staff: 'Does not fire (it also does not fire for recurring bookings)' },
    { aspect: 'Appointment Status trigger', pub: 'Can fire; Modified By filter option: Customer', staff: 'Can fire; Modified By filter option: User' },
    { aspect: 'Calendar notifications', pub: 'Configured in the Notifications tab', staff: 'Not documented by HighLevel: test it' },
    { aspect: 'What to test separately', pub: 'Contact matching, confirmation, reminders', staff: 'Correct contact selected, which reminders fire' },
  ];

  const evidenceRows = [
    { check: 'Contact entered workflow', where: 'Enrollment History', proves: 'Trigger and filters matched', notProves: 'That a message was sent' },
    { check: 'Send action executed', where: 'Execution Logs', proves: 'HighLevel executed the action', notProves: 'That the provider accepted it' },
    { check: 'SMS failure', where: 'Conversations and message details', proves: 'A visible error or failure', notProves: 'No error does not prove the handset received it' },
    { check: 'Email acceptance', where: 'Workflow Email action > Statistics', proves: 'The recipient\u2019s server accepted it', notProves: 'Inbox placement' },
    { check: 'Actual receipt', where: 'The test inbox and test phone', proves: 'The intended test recipient received it', notProves: 'That every real contact will receive it' },
  ];

  const troubleshootingRows = [
    {
      n: 1,
      see: 'Reminder reaches the wrong person',
      documented: 'Sticky Contact updated the wrong record; deduplication matched another contact; guests enrolled; Additional recipients set',
      possible: 'Shared family or business phone; staff picked the wrong contact',
      where: 'Appointment > contact; Sticky Contact; dedupe settings; recipient settings',
      do: 'Turn off Sticky Contact where staff book; fix recipients; merge duplicates; rebook',
    },
    {
      n: 2,
      see: 'Reminder goes to an old email or phone',
      documented: 'Email send success is based on the primary contact email; dedupe matched an older record',
      possible: 'Old number in the primary field; message sent to a custom field',
      where: 'Compare contact details with what was entered; search by email and phone',
      do: 'Update primary fields; merge duplicates; review custom-field recipients',
    },
    {
      n: 3,
      see: 'Booking succeeds, no reminder triggered',
      documented: 'Workflow still in draft; calendar ignores staff and recurring bookings; filters don\u2019t match; Reminder notification not configured',
      possible: 'Customer Booked Appointment trigger used outside the filter',
      where: 'Enrollment History; trigger filters; Notifications tab',
      do: 'Use Appointment Status with the right filters; enable the reminder',
    },
    {
      n: 4,
      see: 'Workflow runs, message not received',
      documented: 'Sent without final error still needs carrier status; filtering (30007); A2P errors; STOP; DND; missing country code; email \u201cDelivered\u201d is server acceptance only',
      possible: 'Spam folder; phone off; sending-domain problems',
      where: 'Execution Logs; Conversations indicator; Email Statistics; inbox and phone',
      do: 'Fix A2P, number format or DND; fix email deliverability',
    },
    {
      n: 5,
      see: 'Confirmation works, reminder doesn\u2019t',
      documented: 'Different systems send each; Wait \u201calready passed\u201d option can skip outbound messages; cancellation removes the contact',
      possible: 'Reminder notification off; reminder workflow filtered to a different status',
      where: 'Reminder-source inventory; Wait settings; Execution Logs',
      do: 'Align both systems; set the \u201calready passed\u201d option deliberately',
    },
    {
      n: 6,
      see: 'Several reminders for one appointment',
      documented: 'Calendar notifications and workflows both active; workflow runs once per enrolled guest; new bookings re-enter regardless of Allow Re-entry',
      possible: 'Two workflows with overlapping triggers',
      where: 'Count messages per source in Conversations; review appointment workflows',
      do: 'One reminder system per message; tighten filters; review re-entry',
    },
    {
      n: 7,
      see: 'Test booking reaches a real customer',
      documented: 'Sticky Contact; dedupe matched a real customer\u2019s email or phone; tests send real messages',
      possible: 'Shared office phone used as the test number',
      where: 'Which contact the test booking attached to',
      do: 'Unique test details; cleared browser; dedicated test contact',
    },
    {
      n: 8,
      see: 'Contact is right, appointment is on another contact',
      documented: 'Sticky Contact; staff selected another contact in the booking modal; duplicates',
      possible: 'Booking form prefilled from an earlier visit',
      where: 'Appointment > contact; Appointments tab; duplicate search',
      do: 'Merge duplicates; rebook on the correct contact',
    },
    {
      n: 9,
      see: 'Reminder arrives at the wrong time',
      documented: 'Contact timezone vs location timezone; guests inherit the primary contact\u2019s timezone; Wait timing is relative to the appointment',
      possible: 'Location timezone set wrong; user display timezone differs',
      where: 'Appointment time on contact vs calendar; Executed On in Execution Logs',
      do: 'Fix location timezone or disable contact timezone; retest',
    },
    {
      n: 10,
      see: 'Published workflow doesn\u2019t enrol the test contact',
      documented: 'Filters exclude the booking; Customer Booked Appointment ignores staff and recurring bookings; status-change re-entry needs Allow Re-entry',
      possible: 'Contact already active in the workflow',
      where: 'Enrollment History; trigger configuration',
      do: 'See appointment workflow not triggering',
    },
  ];

  const qaChecklist = [
    'Every reminder source listed: Notifications tab and every appointment-triggered workflow',
    'Test contact uses a tester-owned email and mobile number, with country code',
    'DND is off for the test contact',
    'Contact Deduplication Preferences and Sticky Contact checked',
    'Booked through the live public link in a cleared browser',
    'Staff-created booking tested separately, if staff book appointments',
    'Appointment attached to the test contact; no duplicate contact created',
    'Guests checked, if the booking included guests',
    'Recipients checked on every calendar notification and every Send Email or Send SMS step',
    'Correct workflow shows the test contact in Enrollment History',
    'Wait timing and \u201cIf this date has already passed\u201d option checked',
    'Contact and location timezone checked',
    'Execution Logs show each send step',
    'No red failure indicator in Conversations',
    'Email Statistics show Delivered, and the email is in the test inbox (spam checked)',
    'SMS received on the test phone',
    'Reschedule, cancellation and no-show paths tested',
    'Test records cleaned up and the result documented',
  ];

  const cleanupItems = [
    'Cancel test appointments so they do not block availability or count as real bookings. Delete them only if that will not remove records your business needs to keep.',
    'Tag or remove test contacts. A consistent tag such as \u201cQA test\u201d makes them easy to find and exclude. If you keep a test contact for future tests, keep it clearly named.',
    'Exclude test records from reporting where appointment or no-show figures are reviewed.',
    'Review test tags and workflow filters so a test tag does not start or block real workflows.',
    'Restore settings you changed for the test, such as Sticky Contact, a Wait option or a notification recipient.',
    'Record the result: date, calendar, booking path, which messages arrived, and anything that failed. This gives you a baseline for the next change.',
  ];

  const docsList = [
    'Calendar: Email, In-App, SMS & WhatsApp Appointment Notifications',
    'Workflow Trigger: Appointment Status',
    'Workflow Trigger: Customer Booked Appointment',
    'Appointment scenarios in Workflow',
    'Manually Booking Calendar Appointments',
    'Workflow Action: Wait',
    'Allow Duplicate Contacts (Contact Deduplication Preferences)',
    'Sticky Contact in Forms, Surveys, and Calendars',
    'Disable Contact Timezone',
    'Workflows: Execution Logs and Enrollment History',
    'Test Workflow',
    'Workflow Action: Send SMS',
    'Workflow Action: Send Email',
    'Troubleshooting SMS Delivery Issues',
    'Email Statistics',
    'How to Use Do Not Disturb (DND)',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your reminder setup.</p>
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
          <span className="text-[#1A2236] font-medium">Test GoHighLevel Appointment Reminders</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">Tutorial</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Appointment Reminders</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How to Run a Test Booking in GoHighLevel and Check Reminders Reach the Right Contact
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last checked against HighLevel documentation: 14 December 2026</span></div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              The safest way to test GoHighLevel appointment reminders is to book an appointment through the same route your customers use, with a dedicated test contact whose email inbox and mobile number you control. Then check five things in order: the appointment, the contact record it is attached to, the automation that should send the reminder, the email address and phone number each message is addressed to, and the evidence that each message was sent, accepted and received.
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
              href="#what-proves"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              See the Five Checks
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
                  src="/blog/test-gohighlevel-appointment-reminders-checklist.png"
                  alt="Five checks for testing GoHighLevel appointment reminders: booking, contact, automation, recipient and delivery"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Five checks for testing GoHighLevel appointment reminders: booking, contact, automation, recipient and delivery</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Keep one limit in mind. A test that passes proves that one booking path worked for one test contact. It does not prove that every contact, calendar or booking scenario will behave the same way, so test each path your business actually uses.
            </p>

            <h2 id="what-proves" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What a GoHighLevel test booking proves (and what it doesn&rsquo;t)
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel appointment reminder depends on a chain of five links. A booking that appears on the calendar only proves the first one. Each link needs its own check, and a failure at any point stops the reminder from reaching the right person.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Link</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What &ldquo;working&rdquo; means</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">How you confirm it</th>
                  </tr>
                </thead>
                <tbody>
                  {chainRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.link}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.means}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.confirm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The most common false positive is treating a workflow that ran as a reminder that arrived. Execution proves HighLevel performed the action. It does not prove the email landed in an inbox or that the text reached a handset. Delivery evidence is covered in its own section below.
            </p>

            <h2 id="before-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Before you test: find where your reminders come from
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GoHighLevel can send appointment confirmations and reminders from two separate systems: calendar notifications and workflows. Before you book anything, find out which one sends each message. Otherwise you cannot tell which setting to fix when something goes wrong.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Calendar notifications</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Calendar notifications are configured per calendar. Go to Calendar &gt; Calendar Settings, select the calendar, and open the Notifications tab. HighLevel lists six notification types: Appointment Booked (Unconfirmed), Appointment Booked (Confirmed), Cancellation, Reschedule, Reminder and Follow-Up, with Email, In-App, SMS and WhatsApp channels (HighLevel: Calendar appointment notifications).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This is often where the GoHighLevel appointment confirmation email comes from, even in accounts where reminders are built in workflows.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Workflow reminders</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Workflow reminders usually start with an appointment trigger such as Appointment Status or Customer Booked Appointment, followed by a Wait action set to a time before the appointment and then a Send Email or Send SMS action. For this test, you only need to identify every published workflow that uses an appointment trigger for this calendar. If you still need to build the reminders, follow our guide to{' '}
              <Link href="/blog/gohighlevel-calendar-booking" className="text-[#0E9BF0] hover:underline">setting up your GoHighLevel calendar and reminders</Link>{' '}
              first.
            </p>

            <h2 id="both-systems" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When both systems are active
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If the calendar&rsquo;s Reminder notification is enabled and a workflow also sends a reminder, the contact can receive both. HighLevel&rsquo;s own notification guide warns about duplicate emails when a separate confirmation is already set up for guests. Decide which system owns each message, and record it before testing:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Message</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Calendar notification?</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Workflow name</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Channel(s)</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Recipients</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Timing</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.message}</td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                      <td className="p-3 text-[#5C6880] align-top"></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 id="safe-test-contact" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Set up a safe test contact
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A safe GoHighLevel test booking uses a contact that exists only for testing. Create a contact with an obvious name, such as &ldquo;QA Test - Calendar&rdquo;, an email inbox the tester can open, and a mobile number the tester holds. Include the country code: HighLevel states that SMS notification numbers must include country codes for successful delivery.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Never test with a real customer&rsquo;s email address or phone number, or with a shared office line. GoHighLevel tests are real. HighLevel&rsquo;s Test Workflow documentation says tests execute real actions and advises using test data to avoid sending unintended messages or changing customer records (HighLevel: Test Workflow). The same applies to a test booking.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Before booking, check three settings that decide which contact record the booking updates:</p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Do Not Disturb (DND).</strong> DND can be set per channel or for all channels, and HighLevel stops communication on channels where DND is enabled (HighLevel: DND). Make sure it is off for the test contact, or you are testing DND rather than your reminders. Note that some calendar notification emails can bypass Email DND.</li>
              <li><strong className="text-[#1A2236]">Contact Deduplication Preferences (Settings &gt; Business Profile).</strong> When duplicate contacts are not allowed, a submission whose email or phone matches an existing contact updates that contact instead of creating a new one. Matching uses a primary field (Email by default, or Phone) and then an optional secondary field (HighLevel: Allow Duplicate Contacts). This is why reusing a real customer&rsquo;s details can attach your test booking to their record.</li>
              <li><strong className="text-[#1A2236]">Sticky Contact (Calendars &gt; Calendar Settings &gt; select the calendar &gt; Forms &amp; Payments).</strong> Sticky Contact stores previously entered details in the browser. HighLevel warns that when several people submit from the same device, &ldquo;saved data can cause subsequent submissions to update the wrong contact record&rdquo;, and recommends not using it where team members book on behalf of customers (HighLevel: Sticky Contact). Calendars that use a custom form manage this setting in the form instead.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel says that deleting browser cookies removes Sticky Contact&rsquo;s saved data. Its documentation does not say whether a private or incognito window prevents Sticky Contact behaviour, so do not rely on one. Use a cleared browser, and check this behaviour in your GoHighLevel account before relying on it.
            </p>

            <h2 id="run-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Run the test booking the way customers book
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Run the test the same way real appointments enter the calendar. If customers book online and staff also book by phone, those are two different paths and need two tests.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Public booking link</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Open the calendar&rsquo;s live public booking link (the one on your website or in your messages, not a preview), choose a slot and complete the booking with the test contact&rsquo;s name, email and phone. This is the primary test because it reproduces what a customer experiences.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Staff-created appointment</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Staff can also create appointments manually, for example from the Calendar view, from a contact&rsquo;s Appointments section, from Conversations or from Opportunities. In the booking modal, staff choose the calendar and the contact (HighLevel: Manually booking appointments). Selecting the wrong contact here attaches the appointment, and its reminders, to that person.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]"></th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Public booking link</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Staff-created appointment</th>
                  </tr>
                </thead>
                <tbody>
                  {publicVsStaffRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.aspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pub}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.staff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The trigger behaviour comes from HighLevel&rsquo;s Customer Booked Appointment and Appointment Status trigger documentation. Appointment Status offers a Modified By filter with four options: API, Customer, User and Workflow. HighLevel&rsquo;s documentation does not confirm whether calendar notifications fire for staff-created appointments. Check this behaviour in your GoHighLevel account before relying on it.
            </p>

            <h2 id="no-wait-24" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test a reminder without waiting 24 hours
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              To test a reminder set for 24 hours before the appointment without waiting a day, you have two options. You can book a slot that falls just outside the reminder window and wait, or book a slot inside the window and check what the Wait action does when its time has already passed.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              In a workflow, a Wait action set to an appointment can run at the scheduled time, before it or after it. Its &ldquo;If this date has already passed&rdquo; setting has four options: Continue to next action, Go to specific step, Exit Contact from automation, and Skip all outbound communication actions till next wait or event start date action (HighLevel: Wait action). This matters for testing and for real customers. If you book a slot two hours away and the 24-hour Wait is set to skip outbound communication, the reminder will not send. That can be correct behaviour, but it looks like a failure if you do not know the setting. Choose the option deliberately, then test a booking inside the window and a booking outside it. Calendar Reminder notifications are timed differently, so check those separately.
            </p>

            <h2 id="confirm-appointment" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Confirm the appointment is attached to the right contact
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              A GoHighLevel appointment sends reminders to the contact it is attached to, not to the person you think booked it. Check the attachment directly:
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Open the test appointment from the calendar.</li>
              <li>Check which contact is linked to it.</li>
              <li>Confirm that contact&rsquo;s email address and phone number match the test details you entered.</li>
              <li>Open the contact record.</li>
              <li>Open the Appointments tab and confirm the test appointment is listed there.</li>
              <li>Search Contacts for the test email, then separately for the test phone number. More than one result means a duplicate contact exists, and the booking may be on the wrong one.</li>
              <li>If the booking included guests, find each guest&rsquo;s contact record as well.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Guests matter because HighLevel creates or matches a contact for each guest by email or phone, and new guests inherit the primary contact&rsquo;s timezone (HighLevel changelog: guest enhancements). Depending on how the workflow is configured, guests can also be enrolled, which is covered below.
            </p>

            <h2 id="check-recipients" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Check which email and phone each reminder will use
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is where many &ldquo;the reminder went to the wrong person&rdquo; problems start. Once the appointment is on the right contact, check who each message is actually addressed to.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Calendar notifications.</strong> In the Notifications tab, each notification has its own recipients. Email notifications can go to the Contact, Guest, User and Additional emails. SMS notifications can go to the Contact, the Assigned User and Additional phone numbers. A customer reminder that also has the Assigned User ticked, or an internal alert that has Contact ticked, will reach people it was not meant for. Keep internal staff notifications and customer reminders clearly separated.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">Workflow Send Email.</strong> HighLevel states that &ldquo;Workflow send success/failure is determined by the primary contact email.&rdquo; CC and BCC fields can add more recipients, so check those too (HighLevel: Send Email action). The Send test email button only validates formatting and content; it does not confirm CC or BCC delivery.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Workflow Send SMS.</strong> HighLevel&rsquo;s Send SMS documentation does not state which phone field the action uses in every configuration (HighLevel: Send SMS action). Do not assume a field mapping. After the test, open the sent message in Conversations and confirm the number it went to. If a workflow sends to a custom field rather than the contact&rsquo;s primary details, confirm that field holds the right value for the test contact.
            </p>

            <h2 id="confirm-workflow" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Confirm the right workflow enrolled the right contact
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If a workflow sends your reminder, open it from Automation &gt; Workflows and check Enrollment History. The test contact should appear in the reminder workflow, and only in the workflows you expect.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">If the contact is missing, or the wrong contact appears, check the trigger configuration:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">In Calendar and In Calendar Group:</strong> does the filter include the calendar you booked on?</li>
              <li><strong className="text-[#1A2236]">Appointment Status:</strong> is the filter limited to a status the test booking did not have, such as Confirmed only?</li>
              <li><strong className="text-[#1A2236]">Event Type and Modified By:</strong> does the filter exclude how the appointment was created?</li>
              <li><strong className="text-[#1A2236]">Tags:</strong> does the contact need a tag it does not have?</li>
              <li><strong className="text-[#1A2236]">&ldquo;Who should be enrolled into the workflow?&rdquo;:</strong> Contact only, Contact and Guests, or Guests only. With guests enrolled, the workflow runs once for the primary contact and once for each guest.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the contact did not enrol at all, the problem is a trigger problem rather than a recipient problem. Our guide on{' '}
              <Link href="/blog/gohighlevel-appointment-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">why an appointment workflow isn&rsquo;t triggering</Link>{' '}
              covers that diagnosis in depth, and our guide to{' '}
              <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">reading Enrollment History and Execution Logs</Link>{' '}
              explains the logs themselves.
            </p>

            <h2 id="check-timezone" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Check reminder timing and time zones
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel reminder can send at the planned interval and still arrive at an unexpected local time. Usually that comes down to which timezone is being applied. HighLevel uses each contact&rsquo;s timezone by default. The Disable Contact Timezone setting (Settings &gt; Business Profile &gt; General) makes all bookings use the location&rsquo;s timezone instead (HighLevel: Disable Contact Timezone). Workflow Wait actions are timed relative to the appointment, and the &ldquo;If this date has already passed&rdquo; option decides what happens when that time is already behind you.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              For example, suppose a location is set to US Eastern time and a contact books from Los Angeles. The appointment is at 2:00 PM Eastern, which is 11:00 AM Pacific. If someone on your team reads the time in one zone and the customer reads it in another, a reminder that says &ldquo;your appointment at 2:00&rdquo; can look wrong even though it was sent on schedule. Compare the appointment time on the contact with the calendar view, then check the reminder text.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Execution Logs show when each action ran, and the Executed On column includes the timezone (HighLevel: Execution Logs and Enrollment History). Use it to see the exact time a reminder step executed. HighLevel&rsquo;s documentation does not say which timezone calendar Reminder notifications use. Check this behaviour in your GoHighLevel account before relying on it, especially if your contacts are spread across time zones.
            </p>

            <h2 id="prove-delivery" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Prove the message was sent, accepted and received
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              This is the step most tests skip. There are three different levels of evidence, and each one proves less than people assume:
            </p>
            <ol className="space-y-1 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li><strong className="text-[#1A2236]">Sent:</strong> HighLevel executed the send action.</li>
              <li><strong className="text-[#1A2236]">Accepted:</strong> the receiving email server or SMS provider accepted the message.</li>
              <li><strong className="text-[#1A2236]">Received:</strong> the intended person actually got it.</li>
            </ol>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it proves</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it does not prove</th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.check}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.proves}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.notProves}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">SMS evidence</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In Conversations, failed SMS and MMS messages show a red warning indicator; hover over or select it to read the inline error. HighLevel&rsquo;s SMS troubleshooting guide lists error 30007 as a common sign of filtering, 30032 for an unverified toll-free number, 30033 for a suspended A2P campaign and 30034 for a number not fully registered for A2P messaging (HighLevel: Troubleshooting SMS delivery).
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The guide also says that if a message shows as sent without a final delivery error, you should check the provider and carrier delivery status. In other words, GoHighLevel SMS not sending and an SMS that looks sent but never arrives are different problems. A2P 10DLC registration, number formatting, DND and STOP opt-outs can all affect delivery. Once a recipient replies STOP, outbound messages stay blocked until they opt back in. See{' '}
              <Link href="/blog/what-is-a2p-10dlc" className="text-[#0E9BF0] hover:underline">what A2P 10DLC registration is</Link>{' '}
              and{' '}
              <Link href="/blog/a2p-error-codes-explained" className="text-[#0E9BF0] hover:underline">what A2P error 30034 means</Link>{' '}
              for the registration side.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Email evidence</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              For a workflow email, open the Send Email action and select Statistics. HighLevel defines Delivered as &ldquo;Successfully accepted by recipient servers&rdquo; (HighLevel: Email Statistics). That means the receiving server took the message. It does not mean it reached the inbox: it can still land in spam, promotions or another folder. HighLevel also notes that among SMTP providers only Mailgun gives full visibility of metrics such as delivered and bounced; other providers may show only opens and clicks. If reminders are accepted but filtered, our guide on{' '}
              <Link href="/blog/gohighlevel-email-deliverability" className="text-[#0E9BF0] hover:underline">GoHighLevel emails going to spam</Link>{' '}
              covers the causes.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Actual receipt</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              The strongest evidence is the simplest: open the test inbox (including spam) and the test phone, and confirm each expected message arrived, with the right content, at the right time. Record what you found. A workflow status alone never proves delivery. For broader cases where a workflow fired but a later step failed, see{' '}
              <Link href="/blog/gohighlevel-workflow-triggered-not-working" className="text-[#0E9BF0] hover:underline">why a workflow triggered but a step didn&rsquo;t work</Link>.
            </p>

            <h2 id="reschedule-cancel" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test the reschedule, cancel and no-show paths
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A first booking that sends the right reminders does not prove what happens next. If customers can reschedule or cancel, or staff mark no-shows, test each path with the same test contact.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Reschedule the test appointment to a new time.</strong> Check whether the old reminder still sends, whether a new reminder is scheduled for the new time, and whether the contact re-entered the workflow.</li>
              <li><strong className="text-[#1A2236]">Cancel the appointment.</strong> Check whether any pending reminder still sends.</li>
              <li><strong className="text-[#1A2236]">Mark the appointment as No-show</strong> and check that the right follow-up (and only that) runs.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s documentation is not consistent on reschedules. The Appointment Status trigger FAQ says a rescheduled appointment is treated as a new one and the contact re-enters the workflow from the beginning. The Appointment scenarios in Workflow article says a rescheduled contact is removed and re-enters only if Allow Re-entry is enabled. The same article says cancellation pulls the contact out of the workflow, but you should still confirm that no pending reminder sends after a cancellation. Check this behaviour in your GoHighLevel account before relying on it. Our guide on{' '}
              <Link href="/blog/gohighlevel-workflow-reentry" className="text-[#0E9BF0] hover:underline">how workflow re-entry works</Link>{' '}
              explains the setting itself.
            </p>

            <h2 id="troubleshooting" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Troubleshooting: when reminders go to the wrong person, arrive late, or never arrive
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use this table to match what you see to where the chain broke. &ldquo;Documented&rdquo; causes are described in HighLevel&rsquo;s documentation. &ldquo;Possible&rdquo; causes are common explanations that need checking in your account.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What you see</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Documented causes</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Possible causes</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Where to look</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to do</th>
                  </tr>
                </thead>
                <tbody>
                  {troubleshootingRows.map((row) => (
                    <tr key={row.n} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.n}. {row.see}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.documented}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.possible}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.where}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.do}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If several rows apply at once, the booking, contact and automation setup usually need reviewing together rather than one setting at a time. That is the kind of review our{' '}
              <Link href="/services/workflow-automation" className="text-[#0E9BF0] hover:underline">GoHighLevel workflow automation</Link>{' '}
              team carries out. For row 10 specifically, see{' '}
              <Link href="/blog/gohighlevel-appointment-workflow-not-triggering" className="text-[#0E9BF0] hover:underline">appointment workflow not triggering</Link>.
            </p>

            <h2 id="qa-checklist" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Appointment reminder QA checklist
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Run this checklist for each calendar and each booking path you use.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880]">
              {qaChecklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#0E9BF0] mt-0.5">&#9744;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="cleanup" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Clean up after testing
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Test bookings should not leave traces that affect real operations or reporting.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {cleanupItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h2 id="get-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When to get help with booking and reminder setup
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If the test shows problems in more than one link of the chain, the fix is often a setup review rather than one changed setting: which system sends each message, how contacts are matched, which workflows fire and where messages are delivered.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL Scale Up configures GoHighLevel calendars, booking flows, reminders and the workflows around them, and tests them before launch. If you would like help, see our{' '}
              <Link href="/services/calendar-booking" className="text-[#0E9BF0] hover:underline">GoHighLevel calendar and booking setup service</Link>.
            </p>

            <h2 id="docs" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              HighLevel documentation referenced
            </h2>
            <ul className="space-y-2 mb-6 text-sm text-[#5C6880] list-disc list-inside">
              {docsList.map((doc, idx) => (
                <li key={idx}>{doc}</li>
              ))}
            </ul>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Still testing your reminder chain?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our GHL experts directly. We&rsquo;ll help you find where it broke.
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
                <Link href="/blog/gohighlevel-calendar-booking" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Calendar &amp; Booking Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-appointment-workflow-not-triggering" className="text-sm text-[#0E9BF0] hover:underline">Appointment Workflow Not Triggering &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-reentry" className="text-sm text-[#0E9BF0] hover:underline">Workflow Re-entry &rarr;</Link>
                <Link href="/blog/gohighlevel-email-deliverability" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Email Deliverability &rarr;</Link>
                <Link href="/blog/gohighlevel-workflow-triggered-not-working" className="text-sm text-[#0E9BF0] hover:underline">Workflow Triggered But Not Working &rarr;</Link>
                <Link href="/blog/what-is-a2p-10dlc" className="text-sm text-[#0E9BF0] hover:underline">What is A2P 10DLC &rarr;</Link>
                <Link href="/blog/a2p-error-codes-explained" className="text-sm text-[#0E9BF0] hover:underline">A2P Error Codes Explained &rarr;</Link>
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
                HighLevel product details in this article were checked against HighLevel&rsquo;s help centre on 16 December 2026. HighLevel updates its features and documentation often, so check the linked articles for the latest details. This article is general information, not legal advice.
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