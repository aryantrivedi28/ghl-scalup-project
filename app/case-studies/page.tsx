// app/case-studies/page.tsx
import CaseStudyCard from '@/components/case-studies/CaseStudyCard';
import Breadcrumb from '@/components/layout/Breadcrumb';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getCaseStudies } from '@/lib/caseStudiesData';

export const metadata = {
  title: 'GHL Scale Up Case Studies Real GoHighLevel Results',
  description:
    'See real outcomes from GHL Scale Up builds specific numbers, real businesses, real results. 200+ builds across real estate, healthcare, SaaS, and marketing agencies.',
  keywords:
    'GoHighLevel case studies, GHL success stories, CRM implementation results, marketing automation case studies, lead generation results, sales pipeline management case studies',
  alternates: {
    canonical: '/case-studies',
  },
};

export default async function CaseStudiesPage() {
  const caseStudies = getCaseStudies();

  return (
    <>
      <Breadcrumb items={[{ label: 'Case Studies' }]} />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#1C2E4A] to-[#111E30] text-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[rgba(248,208,0,0.12)] border border-[rgba(248,208,0,0.2)] text-[#F8D000] text-[0.65rem] font-bold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full mb-5">
            Our Work
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight mb-4">
            Case <span className="text-[#F8D000]">Studies</span>
          </h1>
          <p className="text-white/60 text-base max-w-[600px] mx-auto">
            Real results from real clients. See how we&apos;ve helped
            businesses scale with GoHighLevel.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#F8F9FB] border-b border-[#DDE1E9]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#0E9BF0]">
                200+
              </div>
              <div className="text-sm text-[#5C6880] mt-1">
                Builds Delivered
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#0E9BF0]">
                6
              </div>
              <div className="text-sm text-[#5C6880] mt-1">Countries Served</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#0E9BF0]">
                {caseStudies.length}
              </div>
              <div className="text-sm text-[#5C6880] mt-1">Case Studies</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-[#0E9BF0]">
                97%
              </div>
              <div className="text-sm text-[#5C6880] mt-1">Client Retention</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          {caseStudies.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#4A5568]">No case studies found.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((caseStudy) => (
                <CaseStudyCard key={caseStudy._id} caseStudy={caseStudy} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0B1628]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Build Your{' '}
            <span className="text-[#F8D000]">Success Story?</span>
          </h2>
          <p className="text-white/60 text-base max-w-[600px] mx-auto mb-8">
            Let&apos;s discuss how GHL Scale Up can help your business achieve
            similar results.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#F8D000] text-[#0B1421] font-bold px-8 py-4 rounded-lg hover:bg-[#FFE44D] transition-all shadow-lg hover:shadow-xl"
          >
            Book Your Free Strategy Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}