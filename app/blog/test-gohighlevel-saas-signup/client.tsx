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
    q: 'Does Stripe test mode create a GoHighLevel sub-account?',
    a: 'No. HighLevel says test-mode purchases do not create sub-accounts. Use test mode to check the form, price, trial and declined cards, then confirm provisioning on a genuine order.',
  },
  {
    q: 'Why did payment succeed without a GoHighLevel account being created?',
    a: 'Payment and provisioning are separate steps. Documented causes include a test-mode order, mismatched Stripe accounts on V1, a product not set as an Agency Plan, an email that already has an account and a payment that has not cleared. Search for an existing account before you charge the customer again.',
  },
  {
    q: 'Why are workflows missing after a SaaS signup?',
    a: 'The snapshot may not have been refreshed after the workflows were added, the load may be unfinished, or the workflows may never have been included. Check the version and load details, then compare the account with your expected list. Look for draft workflows before you call one missing.',
  },
  {
    q: 'What should I do if a customer used the wrong email address?',
    a: "Confirm the customer's identity against the order, then correct the email on the user record and have them sign in again. Do not start a second signup. It may create a duplicate account, or none.",
  },
  {
    q: 'Do snapshot updates automatically reach existing customers?',
    a: 'No. Refreshing a snapshot updates the snapshot itself. Existing sub-accounts change only when you push the update to them, and you choose which accounts and assets receive it.',
  },
  {
    q: 'How often should an agency retest its SaaS signup process?',
    a: 'Retest after any change to the plan, payment setup, snapshot, order form, email, login domain or security settings. A scheduled check is also sensible if you rarely change anything, because HighLevel updates its product often.',
  },
];

export default function TestGHLSaaSSignupClient() {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = [
      'what-should-happen',
      'automatic-configured-manual',
      'prepare-safe-test',
      'stripe-test-mode',
      'test-checkout',
      'verify-subaccount',
      'subaccount-not-created',
      'check-snapshot',
      'snapshot-not-auto',
      'test-access',
      'follow-login-test',
      'login-as-not-enough',
      'roles-permissions',
      'account-ready',
      'test-failures',
      'common-failures',
      'payment-account-problems',
      'snapshot-problems',
      'login-access-problems',
      'record-results',
      'test-log',
      'go-no-go',
      'when-retest',
      'clean-up',
      'fix-or-help',
      'faq',
      'approve-signup',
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
    { id: 'what-should-happen', title: 'What should happen after a SaaS signup?' },
    { id: 'automatic-configured-manual', title: 'Which parts are automatic, configured or manual?' },
    { id: 'prepare-safe-test', title: 'Prepare a safe test before running a signup' },
    { id: 'stripe-test-mode', title: 'Why Stripe test mode is not enough' },
    { id: 'test-checkout', title: 'Test the checkout and payment process' },
    { id: 'verify-subaccount', title: 'Verify the new sub-account was created correctly' },
    { id: 'subaccount-not-created', title: 'Sub-account not created? Check these causes' },
    { id: 'check-snapshot', title: 'Check the correct snapshot was applied' },
    { id: 'snapshot-not-auto', title: 'What a snapshot does not automatically bring' },
    { id: 'test-access', title: 'Test account access as the customer' },
    { id: 'follow-login-test', title: 'Follow the customer-side login test' },
    { id: 'login-as-not-enough', title: 'Why "Login As" is not enough' },
    { id: 'roles-permissions', title: 'Verify roles, permissions and account isolation' },
    { id: 'account-ready', title: 'Confirm the account is ready to use' },
    { id: 'test-failures', title: 'Test what happens when something goes wrong' },
    { id: 'common-failures', title: 'Common SaaS signup failures and how to fix them' },
    { id: 'payment-account-problems', title: 'Payment and account problems' },
    { id: 'snapshot-problems', title: 'Snapshot problems' },
    { id: 'login-access-problems', title: 'Login and access problems' },
    { id: 'record-results', title: 'Record the results and decide readiness' },
    { id: 'test-log', title: 'What to put in the test log' },
    { id: 'go-no-go', title: 'Go or No-Go: how to decide' },
    { id: 'when-retest', title: 'When to retest' },
    { id: 'clean-up', title: 'Clean up test accounts safely' },
    { id: 'fix-or-help', title: 'Fix it yourself or get GoHighLevel SaaS help?' },
    { id: 'faq', title: 'Frequently asked questions' },
    { id: 'approve-signup', title: 'Approve the signup from the customer\u2019s side' },
  ];

  const outcomeTable = [
    { outcome: '1. Payment', check: 'Payment and subscription status', evidence: 'Stripe (V1) or the Agency Sub-Account (V2)', notProve: 'That an account exists' },
    { outcome: '2. Signup recorded', check: 'Right customer, plan and offer', evidence: 'Agency sale email and order record', notProve: 'That provisioning finished' },
    { outcome: '3. Sub-account', check: 'The right account exists, once', evidence: 'Sub-Accounts list and audit log', notProve: 'That the snapshot loaded' },
    { outcome: '4. Snapshot', check: 'Right snapshot and version', evidence: 'Load history and the actual assets', notProve: 'That the assets work' },
    { outcome: '5. User created', check: 'Right name, email and account', evidence: 'User record and audit log', notProve: 'That the customer can log in' },
    { outcome: '6. Login', check: 'Customer signs in unaided', evidence: 'Confirmation from the customer\u2019s side', notProve: 'That permissions are correct' },
    { outcome: '7. Permissions', check: 'Right menus, data and account', evidence: 'Role settings and customer\u2019s view', notProve: 'That integrations work' },
    { outcome: '8. Onboarding', check: 'Messages and first tasks work', evidence: 'Message copies, customer confirmation', notProve: 'Long-term account health' },
  ];

  const causeTable = [
    { cause: 'Test-mode purchase', applies: 'Any signup', check: 'Whether the order was live' },
    { cause: 'Different Stripe accounts, or test keys', applies: 'V1', check: 'The selling sub-account and the agency must use the same Stripe account with live keys' },
    { cause: 'Product not set up as a SaaS plan', applies: 'Funnel and product sales', check: 'Payments \u2192 Products. The product must be tagged as an Agency Plan' },
    { cause: 'Email already has an account', applies: 'Listed in a setup guide written around Stripe checkout. Not confirmed for V2', check: 'Existing users and accounts with that email' },
    { cause: 'Payment not cleared, or subscription not active', applies: 'Slower methods such as ACH bank payments', check: 'Payment status. The account is created once the payment clears' },
  ];

  const resourceTable = [
    { resource: 'Workflows', verify: 'Names, count, triggers, actions, and whether each is published or in draft' },
    { resource: 'Funnels and websites', verify: 'Pages present, forms linked, domain connected, published' },
    { resource: 'Forms and surveys', verify: 'Expected fields, and a test submission saves them' },
    { resource: 'Calendars', verify: 'Availability, assigned staff and time zone' },
    { resource: 'Pipelines', verify: 'Stage names and order' },
    { resource: 'Custom fields', verify: 'Names, types and options' },
    { resource: 'Custom values', verify: 'Template placeholders replaced with this customer\u2019s details' },
    { resource: 'Tags', verify: 'Exact spelling, because workflow conditions depend on it' },
    { resource: 'Email and text templates', verify: 'Merge fields and links' },
    { resource: 'Dashboards', verify: 'Expected dashboard is present and visible' },
  ];

  const problemTable = [
    { problem: 'Feature missing for everyone', inspect: 'Plan features, then Manage Client \u2192 Features and Limits' },
    { problem: 'Feature missing for one user', inspect: 'That user\u2019s Roles and Permissions' },
    { problem: 'User sees other client accounts', inspect: 'User type and assigned accounts' },
    { problem: 'Account exists but login fails', inspect: 'User record, account assignment and login domain' },
    { problem: 'No account exists', inspect: 'Provisioning records, not the password' },
  ];

  const failureScenarioTable = [
    { scenario: 'Declined payment', test: 'Test mode, with a declined test card', result: 'Clear error and no account' },
    { scenario: 'Wrong email', test: 'Rehearsal account, using a second inbox you control as the "mistake"', result: 'Your team spots it and corrects the user' },
    { scenario: 'Account email not opened', test: 'Leave a rehearsal user unactivated for a set period', result: 'Your follow-up process flags it' },
    { scenario: 'Wrong snapshot', test: 'Load a small dummy snapshot into a rehearsal account', result: 'The asset comparison catches it' },
    { scenario: 'Missing workflow', test: 'Expect a workflow that the dummy snapshot lacks', result: 'The asset comparison catches it' },
    { scenario: 'Wrong permissions', test: 'Restrict a test user\u2019s role', result: 'The customer-view check catches it' },
    { scenario: 'Held account', test: 'Turn on approval for new sub-accounts while sales are paused, then follow a pilot order', result: 'The request appears, and approval restores access' },
    { scenario: 'Repeat signup', test: 'Only with an order your provider permits. Try the same email, then a different one', result: 'You record what happened and how to clean it up' },
  ];

  const paymentAccountProblems = [
    { symptom: 'Payment succeeds, no sub-account', cause: 'Documented: test mode, Stripe mismatch (V1), product not an Agency Plan, email already used, payment not cleared', inspect: 'Payment mode and status, product, existing accounts, audit log', fix: 'Fix the cause, then provision once. Do not take a second payment first' },
    { symptom: 'Duplicate or unexpected account', cause: 'Documented: a repeat purchase created a new account', inspect: 'All orders and accounts for that customer', fix: 'Confirm which account holds their data before you cancel or delete anything' },
    { symptom: 'Branding or details incomplete', cause: 'Documented: the naming setting or an empty company field. Check: custom values and domain', inspect: 'Naming setting, order details, custom values', fix: 'Correct the account. The naming setting affects future signups only' },
    { symptom: 'Customer locked out after signup', cause: 'Documented: new accounts held for approval, or paused over billing', inspect: 'SaaS Configurator \u2192 Security, the Requests section and subscription status', fix: 'Approve the account or resolve the billing. After a pause, check whether workflows need republishing, because pausing moves them to draft' },
  ];

  const snapshotProblems = [
    { symptom: 'Wrong snapshot applied', cause: 'Check: wrong snapshot on the plan, or wrong plan sold', inspect: 'Plan settings, order, load history', fix: 'Correct the plan first. Do not load over an account in use without reviewing conflicts' },
    { symptom: 'Workflows missing', cause: 'Documented: snapshot not refreshed. Check: load unfinished, or workflow never included', inspect: 'Version, load details, asset list, draft workflows', fix: 'Refresh the snapshot, then load only what is missing' },
    { symptom: 'Funnel or website missing or offline', cause: 'Documented: it arrives as a draft. Check: it was never included', inspect: 'Sites list, publish state, domain', fix: 'Connect the domain and publish, or load the missing item. Review the content before it goes live' },
    { symptom: 'Calendars or other assets missing', cause: 'Check: not included, or the load did not finish', inspect: 'Load details by category', fix: 'Load only that category, and choose Skip for conflicts' },
    { symptom: 'Integrations not connected', cause: 'Documented: connections do not transfer', inspect: 'The account\u2019s integration settings', fix: 'Reconnect with the customer\u2019s authorisation. Do not use another client\u2019s login' },
  ];

  const loginAccessProblems = [
    { symptom: 'No account email', cause: 'Check: spam, wrong address or a sending problem', inspect: 'User record, inbox, spam, mail logs', fix: 'Correct the address, or have the customer request a password reset from the login page. Read more on emails landing in spam' },
    { symptom: 'Email went to the wrong address', cause: 'Check: a typo at checkout', inspect: 'Order details and user record', fix: 'Verify the customer\u2019s identity before changing a login email' },
    { symptom: 'User is in the wrong sub-account', cause: 'Check: a manual assignment error', inspect: 'User type and assigned accounts', fix: 'Correct it at once and treat it as possible data exposure' },
    { symptom: '"User does not exist in this Agency"', cause: 'Documented: the user is not associated with the agency on that branded domain', inspect: 'Login domain and user record', fix: 'Send the right login link, or correct the user. Do not rerun the signup' },
    { symptom: 'Logged in, but a feature is missing', cause: 'Documented: the plan ceiling or the user\u2019s role', inspect: 'Features and Limits, then Roles and Permissions', fix: 'Change the right layer. Do not grant more than the plan sells' },
  ];

  const signoffChecklist = [
    { test: '1. Offer', pass: 'Plan, price, trial and terms are correct when signed out' },
    { test: '2. Payment', pass: 'One successful payment or trial, on the right plan' },
    { test: '3. Signup record', pass: 'The agency sale email arrives with the right customer' },
    { test: '4. Sub-account', pass: 'Exactly one exists, in the right agency' },
    { test: '5. Account details', pass: 'Name, email and phone match the order' },
    { test: '6. Plan status', pass: 'Right plan, active or trialing' },
    { test: '7. Snapshot', pass: 'Right name and version, with processing finished' },
    { test: '8. Assets', pass: 'Every item on your expected list is present' },
    { test: '9. Working journey', pass: 'Form, contact, workflow and pipeline work together' },
    { test: '10. User record', pass: 'Right email, type, role and sub-account' },
    { test: '11. Account email', pass: 'Arrives with the right branding and a working link' },
    { test: '12. Customer login', pass: 'The customer signs in and lands in the right account' },
    { test: '13. Features', pass: 'Menus match the plan and role' },
    { test: '14. Isolation', pass: 'No other client\u2019s account is visible' },
    { test: '15. Onboarding messages', pass: 'Each arrives once, with correct names and links' },
    { test: '16. Promised extras', pass: 'Done, or assigned to an owner with a date' },
  ];

  const testLogTable = [
    { column: 'Test', example: '8. Assets, Growth plan, sale link' },
    { column: 'Expected result', example: '12 workflows from snapshot version 5' },
    { column: 'Actual result', example: '11 workflows. "Missed call follow-up" is absent' },
    { column: 'Evidence', example: 'Link to load history screenshot and completed asset list' },
    { column: 'Pass/fail', example: 'Fail' },
    { column: 'Owner', example: 'Name of the person fixing it' },
    { column: 'Retest date', example: 'Date of the next full run' },
  ];

  const cleanUpSteps = [
    'Check the real state of the payment and the account. Make sure it is not a customer\u2019s live account.',
    'Disabling SaaS cancels the subscription and permanently deletes the wallet, which holds the account\u2019s usage credit.',
    'Refunds are not automatic. HighLevel says the agency must handle them manually.',
    'Confirm in the billing record that no further charge is scheduled.',
    'Deleting the sub-account has a 24-hour undo window. After that, its data, phone numbers and A2P campaigns are gone.',
  ];

  const helpTriggers = [
    'Provisioning works for some signups and not others.',
    'Different plans or sales routes give different results.',
    'The wrong snapshot keeps loading after you correct the plan.',
    'New customers repeatedly get the wrong permissions.',
    'Nobody can tell which stage is failing.',
    'You are about to increase signups and have no clean run on record.',
  ];

  const sources = [
    'HighLevel Help Center: Getting Started with the SaaS Configurator (modified 2 December 2026)',
    'HighLevel Help Center: HighLevel SaaS Mode FAQs (modified 18 September 2026)',
    'HighLevel Help Center: SaaS Mode Full Setup Guide (modified 20 February 2026)',
    'HighLevel Help Center: SaaS V1 vs SaaS V2 (modified 28 September 2026)',
    'HighLevel Help Center: SaaS Mode Sub-Accounts Are Not Being Generated (modified 29 March 2024)',
    'HighLevel Help Center: Default Naming Conventions for New SaaS Accounts (modified 27 October 2026)',
    'HighLevel Help Center: List of All Outgoing System Generated Emails (modified 30 October 2026)',
    'HighLevel Help Center: Audit Logs (modified 17 December 2026)',
    'HighLevel Help Center: Snapshots Overview (modified 9 October 2026)',
    'HighLevel Help Center: Snapshots Version Management (modified 14 October 2025)',
    'HighLevel Help Center: Refresh or Update Snapshots (modified 27 November 2026)',
    'HighLevel Help Center: How to View Snapshot Load History in a Subaccount (modified 21 July 2026)',
    'HighLevel Help Center: Snapshot Push Update History (modified 13 November 2024)',
    'HighLevel Help Center: Create a New Sub-Account Using Snapshot (modified 19 November 2025)',
    'HighLevel Help Center: Load Snapshots Into Existing Sub-Account (modified 27 September 2026)',
    'HighLevel Help Center: Snapshot Load Retry (modified 20 February 2026)',
    'HighLevel Help Center: Customize the Onboarding Email Sent to New Sub-Account Users (modified 13 June 2024)',
    'HighLevel Help Center: 2FA for New SaaS Sub-Accounts (modified 17 March 2025)',
    'HighLevel Help Center: Login As User (modified 3 December 2026)',
    'HighLevel Help Center: User Access (modified 23 November 2026)',
    'HighLevel Help Center: Sub-Account User Roles and Permissions (modified 10 November 2026)',
    'HighLevel Help Center: SaaS User Level Permissions vs Sub-Account Level Permissions (modified 17 September 2026)',
    'HighLevel Help Center: Troubleshooting Login Issues (modified 25 November 2026)',
    'HighLevel Help Center: Pause / Resume Sub-Accounts (modified 11 February 2026)',
    'HighLevel Help Center: How to Delete a Sub-Account (modified 26 January 2026)',
    'HighLevel Support: SaaS Platform FAQ (9 April 2026)',
    'HighLevel Changelog: Agency Audit Logs When SaaS Locations Are Created (31 January 2023)',
    'HighLevel Changelog: Handle Duplicate Accounts Creation (undated)',
    'HighLevel Changelog: Mandatory Email and Phone Verification for SaaS Sub-Accounts (undated)',
    'Stripe: Testing (undated)',
  ];

  const ProjectHelpCard = () => (
    <div className="bg-[#0B1628] rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-[#2A3F5F]">
      <div className="text-xl font-bold text-white mb-2 flex justify-center">Project Help</div>
      <p className="text-[15px] text-white/60 leading-relaxed mb-4">Get quick guidance for your SaaS signup test.</p>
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
          <span className="text-[#1A2236] font-medium">Test a GoHighLevel SaaS Signup</span>
        </div>
      </nav>

      <section className="bg-[#0B1628] py-12 md:py-[72px] px-4 md:px-6 relative overflow-hidden">
        <div className="absolute -top-[120px] -right-[120px] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(14,155,240,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute -bottom-[80px] -left-[80px] w-[360px] h-[360px] bg-[radial-gradient(circle,rgba(37,201,125,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">SaaS Mode</span>
            <span className="bg-[rgba(37,201,125,0.15)] text-[#25C97D] text-[11px] font-semibold px-2.5 py-1 rounded-full">GoHighLevel</span>
            <span className="bg-[rgba(248,208,0,0.15)] text-[#F8D000] text-[11px] font-semibold px-2.5 py-1 rounded-full">Signup</span>
            <span className="bg-[rgba(14,155,240,0.15)] text-[#0E9BF0] text-[11px] font-semibold px-2.5 py-1 rounded-full">2026</span>
          </div>

          <h1 className="text-[clamp(28px,6vw,46px)] font-extrabold leading-[1.2] md:leading-[1.15] text-white mb-4 md:mb-5 tracking-[-0.02em]">
            How to Test That a New GoHighLevel SaaS Signup Gets the Correct Snapshot and Account Access
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-7 h-7 overflow-hidden bg-white flex items-center justify-center">
              <img src="/web-app-manifest-192x192.png" alt="GHL Scale Up" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-sm font-medium text-white">Radhika Agrawal</div>
              <div className="text-xs text-white/50">VP Growth and Marketing, GHL Scale Up &middot; <span className="italic">Last updated: 25 December 2026</span> &middot; HighLevel and Stripe documentation checked on 25 December 2026</div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-[#F8D000]" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/60">Short Answer</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              A customer buys your plan and the payment goes through. Does that mean they have a fully configured account? No. A successful GoHighLevel SaaS signup payment proves only that money moved, or that a trial started. To test a GoHighLevel SaaS signup, check eight outcomes separately: the payment, the signup record, the sub-account, the snapshot, the user, the customer&rsquo;s login, their permissions and their onboarding. Each one can fail while the one before it looks fine, and each leaves its own evidence.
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
              href="#record-results"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20"
            >
              Jump to the 16-Test Checklist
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
                  src="/blog/gohighlevel-saas-signup-test-journey.png"
                  alt="Eight-step SaaS signup journey from payment to onboarding"
                  width={1600}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
              <div className="bg-[#F8F9FB] px-4 py-2.5 text-xs text-[#5C6880] border-t border-[#DDE1E9] flex items-center gap-2">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Eight-step SaaS signup journey from payment to onboarding</span>
              </div>
            </div>

            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              This guide is for agencies that already have GoHighLevel SaaS Mode configured. You may be about to sell, or already selling and seeing missing workflows or locked-out customers. If you are still building your plans, start with our{' '}
              <Link href="/blog/gohighlevel-saas-mode-setup" className="text-[#0E9BF0] hover:underline">SaaS Mode setup guide</Link>{' '}
              and come back. Here you will find what to check at each stage, where the evidence sits, how to fix common failures safely and how to decide whether you are ready for real buyers.
            </p>

            <h2 id="what-should-happen" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What Should Happen After a GoHighLevel SaaS Signup?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              After someone buys a GoHighLevel SaaS plan, HighLevel should confirm the payment, create or link a sub-account, apply the plan&rsquo;s snapshot if one is attached, and set up the customer&rsquo;s access. That is the order in HighLevel&rsquo;s SaaS Configurator guide.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Seen from the customer&rsquo;s side, the journey looks like this:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>The customer chooses an offer.</li>
              <li>The payment or trial subscription is processed.</li>
              <li>The signup is recorded and your agency is notified.</li>
              <li>A sub-account, which is the customer&rsquo;s own workspace, is created or linked.</li>
              <li>The snapshot attached to the plan is applied. A snapshot is a saved copy of account assets such as workflows, funnels and calendars.</li>
              <li>A user, which is the customer&rsquo;s login identity, is created from the order details.</li>
              <li>The customer is sent what they need to get in.</li>
              <li>They sign in and see the features their plan and role allow.</li>
              <li>Your onboarding begins.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              The details depend on how you bill and how you configured GHL SaaS Mode. The table below is the backbone of the whole test.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Outcome</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Evidence</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What it does not prove</th>
                  </tr>
                </thead>
                <tbody>
                  {outcomeTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.outcome}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.evidence}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.notProve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              We found no single &ldquo;signup complete&rdquo; status in HighLevel&rsquo;s documentation. You have to put these records side by side yourself.
            </p>

            <h2 id="automatic-configured-manual" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Which Parts Are Automatic, Configured or Manual?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              HighLevel can create a sub-account automatically after a sale, but only with the settings you gave it. It does not run your whole onboarding.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Native:</strong> creating the sub-account and user, applying an attached snapshot, and emailing the agency about the sale.</li>
              <li><strong className="text-[#1A2236]">Configured by you:</strong> the payment connection, plan features, attached snapshot, order form or sale link, account naming, welcome email and approval settings. The snapshot is optional. If none is attached to the plan, none is applied.</li>
              <li><strong className="text-[#1A2236]">Usually manual:</strong> extra users, client-specific values, domains, publishing funnels, phone numbers and message registration.</li>
              <li><strong className="text-[#1A2236]">Third-party:</strong> connections such as Stripe, Google or Facebook, which the customer normally has to authorise.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Billing also comes in two versions. SaaS V1 uses Stripe as its system of record, and SaaS V2 uses the Agency Sub-Account you selected. The Agency Sub-Account is a sub-account set aside for your agency&rsquo;s own business. Both versions can run in the same agency, so note which one each plan uses before you test it.
            </p>

            <h2 id="prepare-safe-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Prepare a Safe Test Before Running a SaaS Signup
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Write down the correct result before you create anything. If you decide what &ldquo;right&rdquo; looks like after seeing the account, a wrong snapshot can easily pass.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Record these for each plan and each sales route, because a funnel order form and a direct sale link are separate paths:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Plan name, price, trial length and billing version (V1 or V2)</li>
              <li>Snapshot name and version</li>
              <li>A list of the assets the snapshot should deliver, with counts</li>
              <li>Expected account name, customer name, email and phone number</li>
              <li>Expected user type, role and visible features</li>
              <li>Expected onboarding messages, in order</li>
              <li>Who saves the evidence, who fixes failures and who cleans up</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              You also need an inbox you control that has never been used in your agency, an SMS-capable phone number and a test log.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Protect real people first. Read through the workflows in the account that sells the plan and in the snapshot itself. Look for anything that messages existing contacts, alerts a client&rsquo;s team or posts to an outside system. Where you can, rehearse with an unlisted offer or separate test plan. Then check the real plan too, because a copy can be right while the original is wrong.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the template has never been checked,{' '}
              <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-[#0E9BF0] hover:underline">test the snapshot itself first</Link>.{' '}
              That answers &ldquo;does this template work in a clean account?&rdquo; This guide answers a different question: &ldquo;did this buyer get the right account, template and access?&rdquo;
            </p>

            <h2 id="stripe-test-mode" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why Stripe Test Mode Is Not Enough to Test Provisioning
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Stripe test mode can check your checkout, but it cannot prove that provisioning works. Provisioning means creating and preparing the customer&rsquo;s account. HighLevel states that &ldquo;test mode purchases do not create sub-accounts.&rdquo;
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              So use two passes. This is our recommended QA method, not a HighLevel feature.
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">Pass A, checkout:</strong> use your payment provider&rsquo;s test mode and test cards to check the form, plan, price, trial and declined payments. Expect no sub-account.</li>
              <li><strong className="text-[#1A2236]">Pass B, provisioning:</strong> follow one genuine order from payment to customer login.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Do not assume you can buy your own plan with a real card and refund it. The official guidance conflicts. A HighLevel support article from March 2024 suggests testing with a valid card and refunding it in Stripe. Stripe&rsquo;s testing page says: &ldquo;Don&rsquo;t use real card details,&rdquo; and that its Services Agreement prohibits live-mode testing with real payment method details. Use a genuine pilot order from a customer who wants the plan, or ask Stripe what it permits before you go ahead. If you use a different provider with V2, check its rules too.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Tell the pilot customer they are among the first, agree what you will record and be ready to help straight away.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Between the two passes, you can rehearse part of the journey without a payment. An agency admin can create a sub-account from a snapshot and add a test user by hand. That lets you practise the asset, login and permission checks below. It does not test the plan&rsquo;s snapshot setting, automatic user creation or the signup email, so it cannot replace Pass B.
            </p>

            <h2 id="test-checkout" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test the Checkout and Payment Process
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Confirm that a buyer sees the right offer, pays the right amount and appears in the right billing record. Do this in Pass A, then check the same points on the genuine order in Pass B.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Open the offer in a private browser window, signed out of GoHighLevel.</li>
              <li>Confirm the plan name and what it promises.</li>
              <li>Confirm the price, currency, billing period and trial terms.</li>
              <li>In Pass A, complete the order with a test card. Then try a card that Stripe lists for declined payments.</li>
              <li>Check the payment and subscription. A paid plan should be active, and a trial should show as trialing.</li>
              <li>Match the customer&rsquo;s name, email, phone and company to what was entered.</li>
              <li>In Pass B, find the agency&rsquo;s sale email. HighLevel sends one when a SaaS plan signup occurs.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Look in the correct place for the plan&rsquo;s version. For V1, start in Stripe. For V2, open the Payments module in your Agency Sub-Account. A pass here means the checkout works. It tells you nothing yet about the account behind it.
            </p>

            <h2 id="verify-subaccount" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Verify That the New Sub-Account Was Created Correctly
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Whatever your usual GoHighLevel sub-account setup looks like, a new account passes when exactly one exists, it carries the right customer details and it is on the right plan. In Agency View, open Sub-Accounts and check:
            </p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">One account.</strong> Search by the customer&rsquo;s name, company and email. Look for duplicates as well as for the account you expect.</li>
              <li><strong className="text-[#1A2236]">The right agency.</strong> This matters if you run more than one.</li>
              <li><strong className="text-[#1A2236]">The right name.</strong> The name comes from a setting. Under SaaS Configurator &rarr; Advanced Settings &rarr; Sub-Account Onboarding, you choose the company name or the customer&rsquo;s name. If no company name was entered, HighLevel uses the customer&rsquo;s name.</li>
              <li><strong className="text-[#1A2236]">The right details.</strong> Compare email and phone with the order.</li>
              <li><strong className="text-[#1A2236]">The right plan and status.</strong> Open Manage Client and confirm the plan, and whether it is active or trialing.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Then open Agency &rarr; Settings &rarr; Audit Logs. HighLevel says these logs cover sub-account creation, user creation and the SaaS Configurator settings applied after a sale. The announcement does not mention snapshot loading, so do not treat the audit log as snapshot evidence. Entries are deleted after 60 days, so export what you need.
            </p>

            <h2 id="subaccount-not-created" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              GoHighLevel Sub-Account Not Created? Check These Causes
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              If payment succeeded but no account appears, do not ask the customer to pay again. First search for an account that already exists under a different name or email. Then work through the causes HighLevel documents:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Applies to</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to check</th>
                  </tr>
                </thead>
                <tbody>
                  {causeTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.applies}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              GHL sub-account creation and user access are separate problems. A sub-account is the workspace, and a user is the person allowed into it. If there is no workspace, a password reset will not help.
            </p>

            <h2 id="check-snapshot" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Check That the Correct Snapshot Was Applied
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              To confirm that the correct GoHighLevel SaaS snapshot was applied, check the plan&rsquo;s attached snapshot, its version, the account&rsquo;s load history and the actual assets. Then run one working test. Selecting a snapshot, loading it and having assets that work are three different things.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">1. Confirm the Snapshot Attached to the SaaS Plan</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In Agency View, open SaaS Configurator &rarr; Plans &amp; pricing, open the plan the customer bought and read the snapshot name in its features and snapshot settings. Compare it with your written expectation, character by character. &ldquo;Dental v2&rdquo; and &ldquo;Dental v2 OLD&rdquo; are easy to confuse. If the plan has no snapshot attached, an empty account is the expected result, not a loading failure.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">2. Check the Snapshot Version</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A snapshot is a copy taken at one moment. If you changed the source account last week and did not refresh the snapshot, new buyers will not get the change. HighLevel confirms that you must refresh a snapshot to capture new or changed assets. In Account Snapshots &rarr; My Snapshots, open the snapshot and view its Version History tab. Each successful refresh creates a new version. Write down the latest version and its date before the order goes through. A refresh does not change accounts that already exist. They receive changes only through a separate push.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">3. Inspect the Snapshot Load History</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-3">
              HighLevel&rsquo;s load history guide gives this path: Agency View &rarr; Sub-Accounts &rarr; select the account &rarr; Actions &rarr; Snapshot actions &rarr; View snapshot history. It can show:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the snapshot name and last loaded version</li>
              <li>the number of assets</li>
              <li>the status of the load, such as Success or Processing</li>
              <li>the date, and who started the load where that is known</li>
              <li>the asset categories in that load</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Save a screenshot. If the status is Processing, wait and check again before you record a failure. The documentation we reviewed gives no standard loading time.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              One limit matters here. HighLevel&rsquo;s guide does not say whether a load triggered by a SaaS signup always appears in this history. If the entry is missing, do not conclude that nothing loaded. Check the assets.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">4. Compare the Actual Assets With Your Expected List</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              This is the strongest evidence, because it looks at what the customer really has. Compare names and counts, not only categories.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Resource</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to verify</th>
                  </tr>
                </thead>
                <tbody>
                  {resourceTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.resource}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.verify}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              List only what your own snapshot contains. HighLevel supporting an asset type does not mean your template includes one.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Do not stop at a &ldquo;Completed&rdquo; or &ldquo;Success&rdquo; label. In November 2024, HighLevel warned that details for pushed updates could say Completed even when some assets had not loaded. That note is about pushes and may since have been fixed, but counting assets takes little effort and catches the problem either way. Check the state of every workflow too. The HighLevel pages we reviewed do not say whether workflows arrive published or in draft after a signup. For a fuller asset-by-asset review, use our separate{' '}
              <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-[#0E9BF0] hover:underline">GoHighLevel snapshot checklist</Link>.
            </p>
            <h3 className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">5. Test Whether the Important Assets Actually Work</h3>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              An asset can be present and still broken. Create a test contact with an email and phone you control, then run the one journey the customer is paying for:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              <li>Submit the main form.</li>
              <li>Confirm that a contact appears with the right fields filled in.</li>
              <li>Confirm that the right workflow ran, using its{' '}
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-[#0E9BF0] hover:underline">workflow execution logs</Link>.
              </li>
              <li>Check that the opportunity is in the right pipeline and stage.</li>
              <li>Make a booking if the plan includes a calendar.</li>
              <li>Open the messages and click their links. Look for blank merge fields and another client&rsquo;s details.</li>
            </ol>

            <h2 id="snapshot-not-auto" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What a Snapshot Does Not Automatically Bring
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Some things will be missing even after a perfect load. HighLevel&rsquo;s snapshots overview says these do not transfer:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>contacts, conversations and appointments</li>
              <li>Stripe connections</li>
              <li>integrations and other third-party connections</li>
              <li>phone numbers assigned to Voice AI agents</li>
              <li>private dashboards</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Two more need finishing work. Funnels and websites arrive as drafts, so they need a connected domain and publishing before they go live. WhatsApp templates can transfer, but still need the WhatsApp connection and approval. Put these on an onboarding task list so that nobody records them as snapshot failures.
            </p>

            <h2 id="test-access" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test Account Access as the Customer
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel client access is proven when the customer signs in from their own device and lands in the right account. A user record alone does not prove it.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">There are five stages, and any of them can be where things stop:</p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>The user is created. HighLevel&rsquo;s setup guide says it uses the first name, last name and email from the order form.</li>
              <li>The account email is sent.</li>
              <li>The customer completes any verification.</li>
              <li>The customer signs in.</li>
              <li>The customer reaches the intended sub-account.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s documentation does not describe an invitation with an &ldquo;accepted&rdquo; status that you can look up. Treat the first successful sign-in as your proof.
            </p>

            <h2 id="follow-login-test" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Follow the Customer-Side Login Test
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In Pass B, the pilot customer does this while you observe or stay on a call. To rehearse it, use your own test user.
            </p>
            <ol className="space-y-2 mb-4 text-sm text-[#5C6880] list-decimal list-inside">
              <li>For your own test user, use an email address never used in your agency.</li>
              <li>Open the account email in that inbox. If it is not there, check spam.</li>
              <li>Check the sender, branding, wording and login link.</li>
              <li>Open your branded login domain in a private window, on a device where no agency admin is signed in.</li>
              <li>Complete each verification step and write down what appeared.</li>
              <li>Confirm that you land in the intended sub-account.</li>
              <li>Sign out and sign back in. Test the password reset as well.</li>
            </ol>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              <strong className="text-[#1A2236]">The GoHighLevel welcome email.</strong> You can customise it under SaaS Configurator &rarr; Advanced Settings &rarr; Customize Welcome Email. The template lives in the sub-account you chose when you created it. If it is deleted there, customers get HighLevel&rsquo;s default instead, which has the default subject &ldquo;Activate your account&rdquo;. An unbranded email is a useful warning that your template has gone missing.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              <strong className="text-[#1A2236]">Verification prompts.</strong> These can vary. HighLevel&rsquo;s current FAQ says email verification is mandatory and phone verification can be switched off. An older announcement said neither could be. If you run repeat tests, plan your phone numbers. HighLevel&rsquo;s 2FA article, last updated in March 2025, says a number used to verify one sub-account cannot verify another for seven days.
            </p>

            <h2 id="login-as-not-enough" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Why &ldquo;Login As&rdquo; Is Not Enough
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Login As lets an agency admin open an account as a user without that user&rsquo;s credentials. It is a good way to check menus. Because it skips the credentials, it cannot show that:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the account email arrived</li>
              <li>the customer could activate the account</li>
              <li>the password works</li>
              <li>verification can be completed</li>
              <li>your branded login page works on the customer&rsquo;s device</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Use Login As to investigate, and use the customer&rsquo;s own sign-in to approve.
            </p>

            <h2 id="roles-permissions" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Verify Roles, Permissions and Account Isolation
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              GoHighLevel user permissions have two layers. The plan sets the most a sub-account can use, and the user&rsquo;s role can narrow that but not widen it. HighLevel explains this in its article on user and sub-account permissions.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">Check these from the customer&rsquo;s own session:</p>
            <ul className="space-y-2 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li><strong className="text-[#1A2236]">User type.</strong> An Agency user can reach every client account, while an Account user reaches only those selected. A customer should be an Account user.</li>
              <li><strong className="text-[#1A2236]">Assigned sub-account.</strong> It should be theirs, and only theirs.</li>
              <li><strong className="text-[#1A2236]">Role.</strong> HighLevel&rsquo;s pages do not clearly state which role the first customer user gets by default, so confirm it and compare it with your plan.</li>
              <li><strong className="text-[#1A2236]">Visible features.</strong> Match the menus to the plan&rsquo;s feature list.</li>
              <li><strong className="text-[#1A2236]">Data access.</strong> Create a test contact. If it exists but this user cannot see it, look at Only Assigned Data, which limits a user to records associated with them.</li>
              <li><strong className="text-[#1A2236]">Account switcher.</strong> Open it. No other client&rsquo;s account should appear.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Account isolation is a security check, not a cosmetic one. If a customer can open another client&rsquo;s account, stop selling, remove the access and find out what they could see.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Problem</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to inspect</th>
                  </tr>
                </thead>
                <tbody>
                  {problemTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.problem}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.inspect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              HighLevel&rsquo;s articles describe the user list as both Settings &rarr; Users and Settings &rarr; My Staff, so your screen may show either label.
            </p>

            <h2 id="account-ready" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Confirm the Account Is Ready to Use
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              An account is ready when the customer can do the first thing they paid for without your team stepping in. GoHighLevel SaaS onboarding covers more than the snapshot, so separate what every customer needs from what this plan promised.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-2">Essential for every signup</div>
                <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                  <li>Correct account name and details</li>
                  <li>Expected snapshot assets present</li>
                  <li>Main workflow, form or funnel works</li>
                  <li>Customer has signed in</li>
                  <li>Role, features and isolation are correct</li>
                  <li>Onboarding messages arrive once, with correct names and links</li>
                </ul>
              </div>
              <div className="bg-[#F8F9FB] border border-[#DDE1E9] rounded-xl p-4">
                <div className="text-sm font-bold text-[#1A2236] mb-2">Only if the plan promises it</div>
                <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                  <li>Domain connected and pages published</li>
                  <li>Phone number and message registration</li>
                  <li>Calendar connected to the customer&rsquo;s own calendar</li>
                  <li>Payment, Google or Facebook connections</li>
                  <li>Extra staff users</li>
                  <li>Custom reports, AI agents or training sessions</li>
                </ul>
              </div>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Give every item in the second column an owner and a date. A funnel that is waiting for the customer&rsquo;s domain is normal. A funnel nobody knows is waiting becomes a support ticket.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Most welcome sequences in GHL SaaS onboarding are workflows you built, so test them like any other. Check for a missing first message, the same message sent twice and links that lead to your agency&rsquo;s own account.
            </p>

            <h2 id="test-failures" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Test What Happens When Something Goes Wrong
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Run a few controlled failures, because you need to know that your checks would catch a real one. Never break a live customer account, or a plan that is on sale, to do this.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Some of these can run in test mode or in a sub-account you created by hand. Others only happen on a live order, so the Stripe caution above applies to them as well.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Scenario</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Safe way to test it</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Expected result</th>
                  </tr>
                </thead>
                <tbody>
                  {failureScenarioTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.scenario}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.test}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A dummy snapshot loaded by hand shows whether your checks catch the wrong assets. To check the plan&rsquo;s own setting, attach the dummy to an unlisted test plan. That needs a live order, so get your provider&rsquo;s agreement first.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Repeat signups are not predictable from the documentation. HighLevel&rsquo;s FAQ says each purchase through Stripe, a funnel or a sale link creates a new sub-account. Its setup guide says an email that already has an account stops one being created. Behaviour may differ between V1 and V2 and between sales routes. Plan for both an unexpected duplicate and no account at all.
            </p>

            <h2 id="common-failures" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Common GoHighLevel SaaS Signup Failures and How to Fix Them
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Find the earliest outcome that failed and start there. A customer reporting &ldquo;GoHighLevel login not working&rdquo; may have a login problem, a missing user or no account at all.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              In these tables, documented means a HighLevel source supports the cause. Check means it is a sensible place to look, not confirmed behaviour.
            </p>

            <h3 id="payment-account-problems" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Payment and Account Problems</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Symptom</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Possible cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to inspect</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Fix, and live-account caution</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentAccountProblems.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.symptom}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.inspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A similar label can mislead you. &ldquo;Paused due to pending approval&rdquo; means you must approve the account. HighLevel&rsquo;s FAQ says &ldquo;Manual Verification Pending&rdquo; is about email or phone verification and does not block access.
            </p>

            <h3 id="snapshot-problems" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Snapshot Problems</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Symptom</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Possible cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to inspect</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Fix, and live-account caution</th>
                  </tr>
                </thead>
                <tbody>
                  {snapshotProblems.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.symptom}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.inspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Override is the risky choice. When you load a snapshot into an existing account, Skip keeps the current item and Override replaces it. HighLevel says an override cannot be undone through the snapshot load. Never use it on a customer&rsquo;s working assets as a quick repair. If a GoHighLevel snapshot is not loading, look for failed items. HighLevel&rsquo;s Snapshot Load Retry works on loads up to 48 hours old, and only if the snapshot has not been refreshed since. The article does not say whether loads triggered by a signup qualify. If you see no retry option, load the missing assets separately.
            </p>

            <h3 id="login-access-problems" className="text-lg md:text-xl font-bold text-[#1C2E4A] mt-6 mb-3">Login and Access Problems</h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Symptom</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Possible cause</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">What to inspect</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Fix, and live-account caution</th>
                  </tr>
                </thead>
                <tbody>
                  {loginAccessProblems.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.symptom}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.cause}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.inspect}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If the sub-account exists but the user does not, add the user to the sub-account under Settings &rarr; Users. If HighLevel says the email already exists in the agency, find that user first instead of inventing a second address.
            </p>

            <h2 id="record-results" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Record the Results and Decide Whether the SaaS Signup Is Ready
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Your GoHighLevel SaaS signup is ready when every essential test passes in one uninterrupted run and you hold the evidence. Use the GoHighLevel SaaS testing checklist below for each plan and sales route.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Test</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Pass when</th>
                  </tr>
                </thead>
                <tbody>
                  {signoffChecklist.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.test}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.pass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Tests 1 to 15 are essential. Test 16 is essential only for items promised at launch. If you have no onboarding messages, mark test 15 &ldquo;not applicable.&rdquo;
            </p>

            <h2 id="test-log" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              What to Put in the Test Log
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Use one row per test, with these seven columns. The example is illustrative, not a real result.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border border-[#DDE1E9] rounded-lg">
                <thead>
                  <tr className="bg-[#F8F9FB]">
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Column</th>
                    <th className="text-left p-3 font-bold text-[#1A2236] border-b border-[#DDE1E9]">Example entry</th>
                  </tr>
                </thead>
                <tbody>
                  {testLogTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-[#DDE1E9] last:border-b-0">
                      <td className="p-3 text-[#1A2236] font-medium align-top">{row.column}</td>
                      <td className="p-3 text-[#5C6880] align-top">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Keep the payment or subscription record, sub-account ID, audit log export, snapshot load details, completed asset list, user record, account email, login confirmation, permissions screenshot and copies of the onboarding messages. Hide payment details, and store customer data only where your team is allowed to.
            </p>

            <h2 id="go-no-go" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Go or No-Go: How to Decide
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              These are recommended acceptance criteria, not a status inside GoHighLevel. Treat them as the last page of your GHL SaaS launch checklist.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">Go when all of these are true:</strong></p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>All essential tests pass in one uninterrupted run.</li>
              <li>A second person, not the builder, has completed the customer login.</li>
              <li>Nobody had to repair anything by hand during the run.</li>
              <li>Known limitations are written down, and each has an owner.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2"><strong className="text-[#1A2236]">No-go if any of these is true:</strong></p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>Payment succeeds but no account is created.</li>
              <li>The wrong snapshot or version is applied.</li>
              <li>The customer cannot sign in.</li>
              <li>The customer can see another client&rsquo;s account.</li>
              <li>An essential asset or permission is wrong.</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A manual fix halfway through is a failed run, even if the account ends up correct. The next buyer will not have you standing by. Fix the cause and run it again.
            </p>

            <h2 id="when-retest" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              When to Retest
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Repeat the affected tests, and always finish with a customer login, after you change:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              <li>the plan, price or trial</li>
              <li>the payment connection</li>
              <li>the order form or sales route</li>
              <li>the snapshot</li>
              <li>the welcome email</li>
              <li>the login domain</li>
              <li>security or approval settings</li>
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              A small change can break something further along. A new plan with no snapshot attached, for example, will take payment perfectly and deliver an empty account.
            </p>

            <h2 id="clean-up" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Clean Up Test Accounts Safely
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Save your evidence first. Then treat billing, SaaS status, the account and refunds as separate jobs:
            </p>
            <ol className="space-y-2 mb-6 text-sm text-[#5C6880] list-decimal list-inside">
              {cleanUpSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>

            <h2 id="fix-or-help" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Fix the Setup Yourself or Get GoHighLevel SaaS Help?
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              Fix it yourself when you can name the stage that failed and the correction is contained. A mistyped email, a role that needs adjusting, a domain to connect or one missing asset all fit that description.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-2">
              Consider outside help when the pattern is harder to explain:
            </p>
            <ul className="space-y-1.5 mb-4 text-sm text-[#5C6880] list-disc list-inside">
              {helpTriggers.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              If payments succeed but accounts, snapshots or logins keep failing,{' '}
              <Link href="/services/gohighlevel-saas-mode" className="text-[#0E9BF0] hover:underline">talk to our SaaS Mode team</Link>.{' '}
              Bring your test log if you have one, because it shows where to look first. You can also{' '}
              <Link href="/book-a-call" className="text-[#0E9BF0] hover:underline">book a call</Link>{' '}
              to talk it through.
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

            <h2 id="approve-signup" className="text-2xl md:text-3xl font-bold text-[#1C2E4A] mt-10 mb-4">
              Approve the Signup From the Customer&rsquo;s Side
            </h2>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-4">
              A GoHighLevel SaaS signup works when the customer is inside the right account, sees the right features and can do what they paid for. Payment is only the first of the eight checks.
            </p>
            <p className="text-sm md:text-base text-[#5C6880] leading-relaxed mb-6">
              Start with your best-selling plan. Write down what a correct account looks like, run the checkout in test mode and rehearse the asset and login checks. Then follow one genuine order all the way to the customer&rsquo;s first sign-in. If it fails, you will know which stage broke and what evidence to fix it with.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-2">Sources</h3>
              <p className="text-xs text-[#5C6880] italic mb-3">
                Checked on 24 December 2026. HighLevel changes its product and documentation often, so confirm menu paths in your own account.
              </p>
              <ul className="space-y-1.5 text-sm text-[#5C6880] list-disc list-inside">
                {sources.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0B1628] to-[#1C2E4A] rounded-xl p-6 text-center my-6">
              <p className="text-white/80 text-sm mb-4 max-w-lg mx-auto">
                <strong className="text-white">Payments succeed, but accounts, snapshots or logins keep failing?</strong>
              </p>
              <p className="text-white/60 text-sm mb-4 max-w-lg mx-auto">
                Talk to our SaaS Mode team. Bring your test log.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/services/gohighlevel-saas-mode" className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-6 py-3 rounded-lg hover:bg-[#FFE44D] transition-all">
                  <MessageCircle className="w-4 h-4" />
                  Talk to our SaaS Mode team
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/book-a-call" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all border border-white/20">
                  <Phone className="w-4 h-4" />
                  Book a call
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDE1E9]">
              <h3 className="text-base font-bold text-[#1A2236] mb-4">Related Articles in This Series</h3>
              <div className="flex flex-wrap gap-3">
                <Link href="/blog/gohighlevel-saas-mode-setup" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel SaaS Mode Setup &rarr;</Link>
                <Link href="/blog/gohighlevel-plan-for-saas-mode" className="text-sm text-[#0E9BF0] hover:underline">Which Plan for SaaS Mode? &rarr;</Link>
                <Link href="/blog/test-gohighlevel-snapshot-before-client-launch" className="text-sm text-[#0E9BF0] hover:underline">Test a GoHighLevel Snapshot &rarr;</Link>
                <Link href="/blog/gohighlevel-setup-checklist" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Setup Checklist &rarr;</Link>
                <Link href="/blog/gohighlevel-enrollment-history-execution-logs" className="text-sm text-[#0E9BF0] hover:underline">Enrollment History &amp; Execution Logs &rarr;</Link>
                <Link href="/blog/gohighlevel-email-deliverability" className="text-sm text-[#0E9BF0] hover:underline">GoHighLevel Email Deliverability &rarr;</Link>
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
                HighLevel and Stripe documentation checked on 24 December 2026. HighLevel updates its product and documentation often, so confirm menu paths in your own account. This article is general information, not legal advice.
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