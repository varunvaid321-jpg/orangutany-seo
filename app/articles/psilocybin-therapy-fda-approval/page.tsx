import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Psilocybin Therapy: The Race for FDA Approval",
  description:
    "The FDA is reviewing a psilocybin drug for hard-to-treat depression, with a target date of July 4, 2027. It is not approved yet. What the trials found and what happens next.",
  alternates: { canonical: "/articles/psilocybin-therapy-fda-approval" },
  openGraph: {
    title: "Psilocybin Therapy: The Race for FDA Approval",
    description:
      "The FDA is reviewing a psilocybin drug for hard-to-treat depression. It is not approved yet. What the trials found and what happens next.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Psilocybin Therapy: The Race for FDA Approval",
  description:
    "The FDA is reviewing a psilocybin drug for hard-to-treat depression, with a target date of July 4, 2027. It is not approved yet.",
  author: {
    "@type": "Person",
    name: "Mei Lin Chen",
  },
  publisher: {
    "@type": "Organization",
    name: "Orangutany",
    url: "https://orangutany.com",
  },
  image: "https://guide.orangutany.com/articles/psilocybin-therapy-fda-approval/fda-campus.jpg",
  datePublished: "2026-03-09",
  dateModified: "2026-12-23",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://guide.orangutany.com/articles/psilocybin-therapy-fda-approval",
  },
};

export default function PsilocybinTherapyFdaApprovalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        <header>
          <h1 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-foreground sm:text-3xl md:text-4xl leading-tight">
            Psilocybin Therapy: The Race for FDA Approval
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            By{" "}
            <Link href="/authors/mei-lin-chen" className="text-primary hover:underline">
              Mei Lin Chen
            </Link>{" "}
            &middot; Orangutany &middot; March 2026, updated December 23, 2026
          </p>
        </header>

                <section className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5 text-sm leading-relaxed text-foreground/90 sm:text-base sm:leading-relaxed">
          <h2 className="font-semibold text-foreground">Update, December 23, 2026</h2>
          <p className="mt-2">
            The FDA has accepted Compass Pathways&apos; application for COMP360,
            a lab-made psilocybin drug, and will review it faster than usual,{" "}
            <a href="https://ir.compasspathways.com/News--Events-/news/news-details/2026/Compass-Pathways-Announces-FDA-Acceptance-of-COMP360-New-Drug-Application-for-Treatment-Resistant-Depression/default.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">the company said on December 23</a>. The target date for a decision
            is July 4, 2027. The company says the FDA plans to act earlier.
          </p>
          <p className="mt-2">
            <strong>This is not an approval.</strong> It means the FDA will now
            review the evidence. We also corrected study results, trial numbers
            and state information from our March version, and added sources.
          </p>
        </section>

        <figure className="my-8">
          <img
            src="/articles/psilocybin-therapy-fda-approval/fda-campus.jpg"
            alt="The FDA sign in front of a brick and glass building at the agency's campus in Silver Spring, Maryland"
            width={1400}
            height={1030}
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            The FDA campus in Silver Spring, Maryland, in 2010. Photo:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:FDA_Sign_%26_Bldg_21_at_Entrance_(5204602349).jpg" className="underline" target="_blank" rel="noopener noreferrer">U.S. Food and Drug Administration</a>
            , public domain
          </figcaption>
        </figure>

        {/* Opening */}
        <section className="mt-10 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
          <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
            Psilocybin is the substance that makes some mushrooms
            psychedelic. A company called Compass Pathways makes it in a lab
            and has tested it on people with depression that other medicines
            did not help. Now the FDA must decide if it works well enough,
            and safely enough, to become a medicine.
          </p>
          <p>
            Here is what the studies found, what they could not show, and what
            still has to happen.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What Is Psilocybin?
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Psilocybin is made by certain mushrooms. The body turns it into psilocin, which acts on serotonin receptors in the brain and changes mood, thinking and what a person sees and hears.
            </p>
            <p>
              The chemist Albert Hofmann first isolated it in 1958. In 1970 the United States put it in Schedule I, the strictest group of controlled drugs, and research nearly stopped for decades. The drug the FDA is reviewing is made in a lab, not taken from mushrooms.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What the Studies Found
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <h3 className="text-base font-semibold text-foreground">Depression that other medicines did not help</h3>
            <p>
              Before the two large trials below, Compass ran a study with 233 people, <a href="https://pubmed.ncbi.nlm.nih.gov/36322843/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">published in 2022</a>. After three weeks, scores on a 60-point depression scale had fallen 6.6 points more on the highest dose than on a very low dose. By 12 weeks the benefit was less clear.
            </p>
            <p>
              Side effects were common: 77% of people had at least one, such as headache, nausea or dizziness. Some people in every dose group had suicidal thoughts or hurt themselves. If you are having thoughts like that, call or text 988 in the US or Canada, any time.
            </p>
            <h3 className="text-base font-semibold text-foreground">Major depression</h3>
            <p>
              In a small Johns Hopkins study, <a href="https://pubmed.ncbi.nlm.nih.gov/35166158/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">published in 2022</a>, 24 people were followed for a year. At 12 months, 75% still had a much lower depression score. But by then everyone had been given psilocybin, so there was no untreated group to compare them with.
            </p>
            <h3 className="text-base font-semibold text-foreground">Fear and low mood in people with cancer</h3>
            <p>
              A 2016 trial at New York University had <a href="https://pubmed.ncbi.nlm.nih.gov/27909164/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">29 patients</a>. About 60 to 80% still felt clearly better after six and a half months. A <a href="https://pubmed.ncbi.nlm.nih.gov/31916890/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">later follow-up</a> reached 15 of them. The researchers said only limited conclusions can be drawn, because everyone had received the drug by then.
            </p>
            <h3 className="text-base font-semibold text-foreground">Alcohol</h3>
            <p>
              In a <a href="https://pubmed.ncbi.nlm.nih.gov/36001306/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">2022 trial with 95 people</a>, all of them had talking therapy. Over 32 weeks, those given psilocybin drank heavily on about 10% of days. Those given a different drug as a comparison did so on about 24% of days.
            </p>
            <h3 className="text-base font-semibold text-foreground">Smoking</h3>
            <p>
              A <a href="https://pubmed.ncbi.nlm.nih.gov/25213996/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">2014 pilot study</a> had only 15 people and no comparison group, so it cannot show whether psilocybin was the reason people quit.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            The Path to FDA Approval
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              In 2018 the FDA gave Compass&apos;s drug &ldquo;Breakthrough Therapy&rdquo; status for treatment-resistant depression. That status speeds up the work on a drug. It does not mean the drug is approved.
            </p>
            <p>
              Compass Pathways is the furthest along. It finished sending its
              application in November 2026, and the FDA accepted it for review
              in December. The drug, COMP360, is synthetic psilocybin given
              under supervision to people whose depression did not improve
              after at least two antidepressants.
            </p>
            <p>
              The application rests on two phase 3 trials and one phase 2b
              study, with more than 1,000 participants in total. The company
              reports these main results, measured on a 60-point depression
              scale after six weeks:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>First phase 3 trial:</strong> scores fell{" "}
                <a href="https://ir.compasspathways.com/News--Events-/news/news-details/2026/Compass-Pathways-Successfully-Achieves-Primary-Endpoint-in-Second-Phase-3-Trial-Evaluating-COMP360-Psilocybin-for-Treatment-Resistant-Depression/default.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">3.6 points more</a>{" "}
                with one 25mg dose than with a placebo.
              </li>
              <li>
                <strong>Second phase 3 trial:</strong> scores fell{" "}
                <a href="https://ir.compasspathways.com/News--Events-/news/news-details/2026/Compass-Pathways-Successfully-Achieves-Primary-Endpoint-in-Second-Phase-3-Trial-Evaluating-COMP360-Psilocybin-for-Treatment-Resistant-Depression/default.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">3.8 points more</a>{" "}
                with two 25mg doses than with two 1mg doses.
              </li>
            </ul>
            <p>
              These are the company&apos;s own findings, not the FDA&apos;s
              conclusions. The FDA now checks the data on benefits and risks
              itself.
            </p>
            <h3 className="text-base font-semibold text-foreground">What happens next</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>The decision:</strong> July 4, 2027 is a target, not a
                promise. Compass holds an FDA voucher meant to shorten the
                review, and some people had{" "}
                <a href="https://apnews.com/article/psilocybin-fda-psychedelic-trump-compass-0dacb9435e033dd12be53dc57f7e5d71" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">expected an answer sooner</a>, the Associated Press
                reports.
              </li>
              <li>
                <strong>If the answer is yes:</strong> the Drug Enforcement
                Administration (DEA) must still move the drug out of Schedule I
                before doctors can use it. It would be the first
                psilocybin drug the FDA has approved.
              </li>
              <li>
                <strong>Until then:</strong> nothing changes for patients, and
                outside approved research, psilocybin stays illegal under US federal law.
              </li>
            </ul>
            <p>
              In August 2024 the FDA turned down a different psychedelic treatment, MDMA for PTSD. One worry was that patients could tell whether they had been given the real drug, which makes a trial harder to trust. Psilocybin trials face the same problem.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What Happens in a Trial
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              People in these trials do not take a capsule home. They are checked first for health problems that would make it unsafe. They meet trained staff before the session, the staff stay with them for the several hours it lasts, and they talk about it together afterwards.
            </p>
            <p>
              This matters when reading the results. The studies tested the drug together with that care, not the drug alone.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What Some States Allow
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              State rules are separate from the FDA&apos;s decision, and outside approved research, psilocybin is still illegal under US federal law.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Oregon:</strong> voters passed Measure 109 in November 2020. The state <a href="https://www.oregon.gov/oha/ph/preventionwellness/pages/oregon-psilocybin-services.aspx" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">licenses and regulates</a> psilocybin services.
              </li>
              <li>
                <strong>Colorado:</strong> voters passed Proposition 122 in 2022. The state licenses healing centers, and <a href="https://coloradosun.com/2025/05/29/psilocybin-healing-industry-colorado-regulations/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">five had a licence by May 2025</a>. State law also allows <a href="https://leg.colorado.gov/bills/sb23-290" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">some personal use</a>, but not sales outside the licensed system.
              </li>
              <li>
                <strong>New Mexico:</strong> the governor signed the Medical Psilocybin Act in April 2025. The health department <a href="https://www.nmhealth.org/about/mcpp/mpp/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">aims to have the program in place by December 31, 2026</a>. We have not found confirmation that patients are being treated yet.
              </li>
              <li>
                <strong>Washington:</strong> a 2023 law set up <a href="https://app.leg.wa.gov/rcw/default.aspx?cite=19.410.010" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">a small pilot program</a> at the University of Washington, for people including veterans and first responders.
              </li>
            </ul>
            <p>
              Checked on December 23, 2026. These rules change, so look at the state&apos;s own website for the latest.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Risks
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              Psilocybin is not harmless. In trials, people take it with
              trained staff beside them. A study in Australia counted{" "}
              <a href="https://pubmed.ncbi.nlm.nih.gov/38771189/" className="text-primary underline hover:text-primary/80 transition" target="_blank" rel="noopener noreferrer">ten deaths linked to psilocybin</a>{" "}
              from 2000 to 2023. Accidents were the most common cause, and most
              of these people had taken other drugs too.
            </p>
            <p>
              The known risks:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Psychiatric contraindications:</strong> Psilocybin is
                contraindicated in people with a personal or family history of
                schizophrenia, psychotic disorders, or bipolar I disorder. The
                compound can trigger psychotic episodes in vulnerable
                individuals, and all clinical trials screen rigorously for
                these conditions.
              </li>
              <li>
                <strong>Psychological distress during sessions:</strong>{" "}
                Psilocybin can produce intense anxiety, fear, paranoia, or
                feelings of losing control during the experience. In clinical
                settings, trained facilitators manage these episodes through
                reassurance and grounding techniques. In uncontrolled settings,
                these experiences can be traumatic.
              </li>
              <li>
                <strong>Cardiovascular effects:</strong> Psilocybin causes
                modest, transient increases in heart rate and blood pressure.
                This can be a danger for people with high blood pressure or heart problems.
              </li>
              <li>
                <strong>Drug interactions:</strong> Psilocybin interacts with
                serotonergic medications, particularly SSRIs and MAOIs. Nobody should
                stop a prescribed medicine without talking to their doctor.
              </li>
              <li>
                <strong>Hallucinogen persisting perception disorder
                (HPPD):</strong> A rare condition in which visual disturbances
                (trailing images, halos, geometric patterns) persist long after
                the psychedelic experience has ended.
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            Wild Mushrooms Are Not This Medicine
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <p>
              The trials use a lab-made drug in an exact amount. A wild mushroom is different: nobody can tell by looking how strong it is, or be sure from a photo what it is.
            </p>
            <p>
              Some deadly mushrooms look like ones that contain psilocybin.{" "}<Link href="/mushrooms/galerina-marginata" className="text-primary underline hover:text-primary/80 transition"><em>Galerina marginata</em></Link>, the funeral bell, is small and brown and has the same poisons as the death cap. They can destroy the liver.
            </p>
            <p>
              If someone may have eaten a poisonous mushroom, do not wait for symptoms. In the US and Canada, call 911 if they collapse, have a seizure, have trouble breathing or cannot be woken. Otherwise call a poison centre now:{" "}
              <a href="tel:+18002221222" className="whitespace-nowrap text-primary underline">1-800-222-1222</a> in the US,{" "}
              <a href="tel:+18447647669" className="whitespace-nowrap text-primary underline">1-844-764-7669</a> in Canada, or{" "}
              <a href="tel:+18004635060" className="whitespace-nowrap text-primary underline">1-800-463-5060</a> in Quebec.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-foreground sm:text-2xl">
            What an Approval Would Change
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base sm:leading-relaxed">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Doctors:</strong> after the DEA step, doctors could use this one drug for the illness it was approved for, under the rules the FDA sets.
              </li>
              <li>
                <strong>Cost:</strong> insurers would decide for themselves whether to pay. An approval does not promise that.
              </li>
              <li>
                <strong>Research:</strong> moving the drug out of Schedule I could make studies easier to run.
              </li>
              <li>
                <strong>Mushrooms:</strong> an approval would cover Compass&apos;s drug. It would not make psilocybin mushrooms legal.
              </li>
            </ul>
            <p>
              If the FDA says no, it would explain why, and the company could run more studies and apply again. We will update this page when there is a decision.
            </p>
          </div>
        </section>

      </article>
    </>
  );
}
