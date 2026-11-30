import React from "react";

const H = ({ children }) => (
  <h3 className="font-bold text-2xl mt-8 mb-3">{children}</h3>
);

const P = ({ children }) => (
  <p className="text-xss font-light leading-normal">{children}</p>
);

const L = ({ items }) => (
  <ul className="text-xss font-light leading-normal list-disc pl-6">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

const AllPartnershipAgreement = () => {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-4 py-16 lg:py-18 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between p-4">
        <div className="prose">
          <p className="text-xss font-bold leading-normal">
            Technology Partnership Agreement &ndash; ScrapeGenius Webhook Integration
          </p>
          <br />
          <P>
            This Technology Partnership Agreement (the &quot;Agreement&quot;) is made at Indore, Madhya Pradesh, India,
            on the date the Partner accepts it as described in Section 17.
          </P>

          <H>BETWEEN</H>
          <P>
            <b>Neuralnetics Technologies Pvt. Ltd.</b>, a company incorporated under the Companies Act,
            2013, having its registered office at 271, Avantika Nagar, Scheme
            No. 51, Indore, Madhya Pradesh, acting through its authorized signatory Mr. Mukesh Singh
            Gehlot, Founder &amp; CEO (hereinafter the &quot;Company&quot;, which expression includes its
            successors and permitted assigns);
          </P>

          <H>AND</H>
          <P>
            <b>the person or business that accepts this Agreement</b> (hereinafter the &quot;Partner&quot;,
            which expression includes its successors and permitted assigns).
          </P>
          <P>
            The Company and the Partner are each a &quot;Party&quot; and together the &quot;Parties&quot;.
          </P>

          <H>RECITALS</H>
          <P>
            A. The Company owns and operates ScrapeGenius, a B2B lead generation software
            delivered as a Windows desktop application, which extracts business-to-business data
            that is publicly available on social media, blogs, directories and websites.
          </P>
          <P>
            B. The Partner owns and operates an Android application
            (the &quot;Partner App&quot;).
          </P>
          <P>
            C. The Parties wish to work together so that the Partner uses ScrapeGenius to extract
            B2B leads and has those leads delivered through a webhook and displayed inside the
            Partner App, on the terms of this Agreement.
          </P>
          <P>NOW, THEREFORE, the Parties agree as follows:</P>

          <H>1. Definitions</H>
          <P>In this Agreement, unless the context requires otherwise:</P>
          <L
            items={[
              <><b>&quot;ScrapeGenius&quot;</b> means the Company&apos;s Windows desktop application of that name, including its updates and related services.</>,
              <><b>&quot;Partner App&quot;</b> means the Android application described in Recital B, together with its updates.</>,
              <><b>&quot;Leads&quot;</b> means B2B (business-to-business) business contact information, such as business name, category, address, phone number, email address and website, extracted using ScrapeGenius from publicly available sources.</>,
              <><b>&quot;Webhook&quot;</b> means the HTTPS endpoint on the Partner&apos;s server to which ScrapeGenius sends Leads in the agreed data format.</>,
              <><b>&quot;Integration&quot;</b> means the connection between ScrapeGenius and the Partner App through the Webhook.</>,
              <><b>&quot;Partner Users&quot;</b> means the Partner&apos;s own authorized users of the Partner App.</>,
              <><b>&quot;End User Agreement&quot;</b> means the Company&apos;s ScrapeGenius license agreement, as updated from time to time.</>,
              <><b>&quot;Confidential Information&quot;</b> means non-public information of a Party, including pricing, technical details, API keys, Webhook credentials and business plans, but not information that is public, already known to the other Party, or independently developed.</>,
              <><b>&quot;Applicable Law&quot;</b> means all laws, rules and regulations in force in India that apply to a Party or to this Agreement.</>,
              <><b>&quot;Effective Date&quot;</b> means the date on which the Partner accepts this Agreement as described in Section 17.</>,
            ]}
          />

          <H>2. Purpose and Scope of the Partnership</H>
          <P>
            The purpose of this Agreement is to allow the Partner to use ScrapeGenius to extract
            Leads and to receive those Leads through the Webhook for display inside the Partner
            App.
          </P>
          <P>
            The Partner will use ScrapeGenius under a valid license purchased from the Company,
            and the End User Agreement applies to that use in addition to this Agreement. If there
            is any conflict between the two, this Agreement prevails for matters concerning the
            Integration, and the End User Agreement prevails for all other matters.
          </P>
          <P>
            This Agreement is non-exclusive. Each Party remains free to work with other persons,
            including on similar products and services.
          </P>
          <P>
            Nothing in this Agreement gives the Partner any right in ScrapeGenius other than the
            limited rights stated here.
          </P>
          <P>
            Any change to the scope of the Integration must be agreed in writing by both Parties.
          </P>

          <H>3. Responsibilities of the Company</H>
          <P>The Company will:</P>
          <L
            items={[
              "Provide the Partner with a ScrapeGenius license, on payment of the applicable fee and subject to the End User Agreement.",
              "Share the documentation and data format needed to set up the Webhook, and give reasonable technical assistance during setup.",
              "Use reasonable efforts to keep the Webhook delivery feature working, and give technical support by email, phone or WhatsApp during its working hours.",
              "Make Leads available only from publicly available sources. The Company does not provide anyone's confidential or private data.",
            ]}
          />
          <P>
            The Company may update, change or improve ScrapeGenius and the Webhook feature
            from time to time. Public websites change their structure often, which can affect
            extraction; the Company will make reasonable efforts to adapt but does not guarantee
            uninterrupted availability or any fixed volume of Leads.
          </P>

          <H>4. Responsibilities of the Partner</H>
          <P>The Partner will:</P>
          <L
            items={[
              "Build, host and maintain the Partner App and the Webhook endpoint at its own cost, and keep them secure (HTTPS, authentication and access control).",
              "Keep all Webhook credentials, API keys and License Keys confidential, and be responsible for all activity carried out through them.",
              "Use ScrapeGenius in line with the End User Agreement, including its license limits.",
              "Be solely responsible for the Partner App, its content, its terms of use and privacy policy for Partner Users, and its compliance with Google Play and other platform policies.",
              "Ensure that Partner Users use the Leads only for lawful B2B purposes and only as permitted by Section 6, and bind Partner Users to terms that say so.",
              "Handle all marketing, onboarding and support for Partner Users. The Company has no direct obligation to Partner Users.",
              "Tell the Company promptly if it becomes aware of any security incident, misuse of Leads or breach of this Agreement.",
              "Not state or suggest that the Partner App is owned by the Company, and use the ScrapeGenius name or logo (for example \"Powered by ScrapeGenius\") only with the Company's written permission.",
            ]}
          />

          <H>5. Webhook Integration and Technical Terms</H>
          <L
            items={[
              <><b>Delivery:</b> ScrapeGenius will send Leads to the Webhook as HTTP POST requests in JSON format, in the data format shared by the Company.</>,
              <><b>Partner&apos;s endpoint:</b> The Partner will provide a valid, always-available HTTPS Webhook URL and an authentication method (such as a secret key or header), and will make sure the endpoint responds correctly and receives, stores and displays the Leads properly.</>,
              <><b>Testing:</b> The Partner will test the Integration before going live and will confirm to the Company in writing (email or WhatsApp is enough) when it is ready.</>,
              <><b>Failed deliveries:</b> The Company may retry failed deliveries as per its settings but does not guarantee delivery. The Company is not liable for Leads that are not received because the Partner&apos;s endpoint is down, slow or misconfigured.</>,
              <><b>Limits:</b> The Company may apply reasonable rate and volume limits to protect its systems. The Integration is the separate integration plan referred to in the End User Agreement, and its fees are set in Section 7.</>,
              <><b>Changes:</b> The Company will give reasonable advance notice (by email or WhatsApp) of any change to the Webhook format that could stop the Integration from working, and the Partner will update its endpoint accordingly.</>,
              <><b>Suspension:</b> The Company may suspend Webhook deliveries without notice if the Partner&apos;s endpoint is insecure, is being abused, or is causing harm to the Company&apos;s systems, and will restore them once the issue is fixed.</>,
            ]}
          />
          <P>Each Party bears its own technical, hosting and development costs.</P>

          <H>6. Permitted Use of Data and Restrictions</H>
          <P>
            <b>Permitted use.</b> The Partner may display the Leads inside the Partner App to Partner Users,
            for those users&apos; own lawful B2B outreach and lead generation.
          </P>
          <P>
            <b>Restrictions.</b> The Partner shall not, and shall not allow any Partner User to:
          </P>
          <L
            items={[
              "Sell, license, rent or hand over the Leads, or any database built from them, to any third party, or offer them as a standalone data product, data feed or API.",
              "Use the Leads for B2C (consumer) purposes or to collect anyone's private or confidential data.",
              "Use the Leads for spam, fraud, harassment, illegal calls or messages, or any unlawful marketing, or breach TRAI/NDNC (DND) rules or the policies of any platform used for outreach.",
              "Reverse engineer, decompile or tamper with ScrapeGenius or the Webhook, or bypass any license check or limit.",
              "Share or transfer License Keys or Webhook credentials.",
              "Use the Leads or ScrapeGenius to build a product that competes with ScrapeGenius.",
            ]}
          />
          <P>The Partner is responsible for any breach of this Section by a Partner User.</P>

          <H>7. Fees and Payment</H>
          <P>
            The fees for the ScrapeGenius license plan and the Webhook Integration plan are the fees
            quoted by the Company in writing at the time of purchase, charged per year, plus
            applicable GST.
          </P>
          <P>
            All fees are payable in advance, exclude GST, and are paid against a GST invoice issued
            by the Company.
          </P>
          <P>
            The license and the Integration will be activated only after full payment is confirmed. If
            a payment is late, the Company may suspend the Integration or the license until it is
            received.
          </P>
          <P>
            On renewal, fees will be at the Company&apos;s new price in effect at that time. The
            Partner&apos;s earlier price does not entitle it to the same price on renewal.
          </P>
          <P>
            Extra services used through ScrapeGenius, such as bulk email, WhatsApp marketing,
            IVR calls, RCS messages, GST verification, email verification and AI-generated
            messages, are paid for separately through credits at the rates on the Company&apos;s
            website. Credits are non-refundable.
          </P>
          <P>
            Fees already paid are non-refundable, except as stated in the End User Agreement&apos;s
            refund policy.
          </P>
          <P>
            Each Party is responsible for its own taxes, and the Company may deduct tax at source
            where the law requires it.
          </P>

          <H>8. Intellectual Property</H>
          <P>
            ScrapeGenius, its name, logo, software code, design, interface, Webhook format and
            documentation, and all related intellectual property, belong to the Company. This
            Agreement gives the Partner only a limited, non-exclusive, non-transferable right to
            use them for the purposes of the Integration.
          </P>
          <P>
            The Partner App, its name, logo, code, design and content belong to the Partner. This
            Agreement gives the Company no ownership of them.
          </P>
          <P>
            Neither Party may use the other&apos;s name or logo without the other&apos;s written permission.
          </P>
          <P>
            Any improvement the Company makes to ScrapeGenius or the Webhook, even if
            suggested by the Partner, belongs to the Company.
          </P>
          <P>
            Each Party&apos;s rights in its own intellectual property continue after this Agreement ends.
          </P>

          <H>9. Data and Confidentiality</H>
          <L
            items={[
              <><b>Confidentiality:</b> Each Party will keep the other&apos;s Confidential Information confidential, use it only for this Agreement, and share it only with employees and advisers who need it and are bound to keep it confidential. A Party may disclose Confidential Information if the law or a court requires it, giving the other Party prior notice where lawful. This duty continues for three years after this Agreement ends, and for trade secrets for as long as they stay confidential.</>,
              <><b>Leads after delivery:</b> Once Leads reach the Webhook, the Partner is responsible for their security, storage, access and display, and must protect them with reasonable safeguards.</>,
              <><b>Company&apos;s copy of data:</b> The Partner acknowledges that, as stated in the End User Agreement, the Company may keep a copy of data extracted using ScrapeGenius and may use or share it on the terms stated there.</>,
              <><b>Partner Users&apos; data:</b> Data about Partner Users belongs to the Partner. The Company will access it only where needed for support and the Integration.</>,
              <><b>Personal information:</b> Each Party will handle any personal information it receives under this Agreement lawfully and with reasonable security.</>,
              <><b>Incidents:</b> Each Party will tell the other without undue delay if it becomes aware of a security breach that affects data shared under this Agreement.</>,
            ]}
          />

          <H>10. Compliance with Laws</H>
          <P>
            Each Party will comply with all Applicable Law in carrying out this Agreement,
            including laws on information technology, consumer protection, advertising and tax.
          </P>
          <P>
            The Partner is responsible for obtaining every licence, registration and consent its
            business needs, including consent for any calls, SMS, email, WhatsApp, IVR or RCS
            messages sent using the Leads, and for following TRAI/NDNC (DND) rules.
          </P>
          <P>
            The Partner is responsible for compliance of the Partner App with the policies of
            Google Play and any other platform on which it is distributed.
          </P>
          <P>
            Neither Party will use this Agreement or the Leads for any illegal, fraudulent or harmful
            purpose. Each Party will cooperate with lawful requests from authorities.
          </P>

          <H>11. Representations and Warranties</H>
          <P>Each Party represents and warrants that:</P>
          <L
            items={[
              "It is duly incorporated or registered and has full power and authority to enter into and perform this Agreement.",
              "Signing and performing this Agreement does not breach any law or any agreement it is bound by.",
              "The person signing for it is duly authorized to do so.",
            ]}
          />
          <P>
            The Partner further represents and warrants that it owns or has the right to operate the
            Partner App, and that the Partner App and its use of the Leads comply with Applicable
            Law.
          </P>
          <P>
            The Company further represents and warrants that it has the right to license
            ScrapeGenius to the Partner.
          </P>

          <H>12. Disclaimer, Limitation of Liability and Indemnity</H>
          <L
            items={[
              <><b>Disclaimer:</b> ScrapeGenius and the Webhook are provided &quot;as is&quot; and &quot;as available.&quot; The Company does not guarantee that they will run without errors or interruption, that Leads will be complete, accurate or up to date (phone numbers may be switched off and emails inactive, since the data is publicly available), that every website can be extracted, or that the Partner will achieve any business result.</>,
              <><b>No indirect loss:</b> To the maximum extent permitted by law, neither Party is liable for any indirect, incidental or consequential loss, such as loss of business, profit or data.</>,
              <><b>Liability cap:</b> The Company&apos;s total liability under this Agreement will not exceed the amount the Partner actually paid to the Company under this Agreement in the twelve months before the claim arose.</>,
              <><b>Indemnity by the Partner:</b> The Partner will indemnify and hold the Company harmless against any claim, loss or expense (including legal fees) arising from the Partner App, the Partner&apos;s or any Partner User&apos;s use of the Leads, breach of Section 6 or Section 10, or unlawful marketing carried out using the Leads.</>,
            ]}
          />

          <H>13. Term and Termination</H>
          <L
            items={[
              <><b>Term:</b> This Agreement starts on the Effective Date and runs for an initial term of one (1) year. It renews for further terms of the same length when the Partner pays the renewal fees, unless either Party gives 30 days&apos; written notice that it will not renew.</>,
              <><b>Termination for convenience:</b> Either Party may end this Agreement at any time by giving the other 30 days&apos; written notice.</>,
              <><b>Termination for breach:</b> Either Party may end this Agreement by written notice if the other commits a material breach and does not fix it within 15 days of notice. The Company may suspend the Integration or terminate this Agreement immediately, without waiting for that period, if the Partner breaches Section 6, 9 or 10, fails to pay fees, engages in fraud or unlawful marketing, or behaves abusively towards the Company&apos;s staff.</>,
              <><b>Effect of termination:</b> The Company will stop the Webhook, the Partner will stop using ScrapeGenius under this Agreement and stop using the Company&apos;s name and logo, and each Party will return or delete the other&apos;s Confidential Information. Fees already paid are non-refundable except as stated in the End User Agreement, and payments due up to the date of termination remain payable.</>,
              <><b>Leads already delivered:</b> The restrictions in Section 6 continue to apply to Leads already delivered to the Partner.</>,
              <><b>Survival:</b> Sections 6, 7 (for amounts due), 8, 9, 12, 14, 15 and 16 continue after termination.</>,
            ]}
          />

          <H>14. Relationship of the Parties</H>
          <P>
            The Parties are independent businesses. The word &quot;partnership&quot; in the title of this
            Agreement describes business cooperation only. This Agreement does not create a
            partnership under the Indian Partnership Act, 1932, or a joint venture, agency or
            employment relationship. Neither Party may bind the other, make promises on the other&apos;s
            behalf, or incur any debt or obligation in the other&apos;s name. Each Party bears its own costs,
            profits, losses and taxes. This Agreement does not give any rights to any person who is
            not a Party.
          </P>

          <H>15. Governing Law and Dispute Resolution</H>
          <P>
            This Agreement is governed by the laws of India. The Parties will first try to settle any
            dispute through mutual discussion between their senior representatives. If the dispute is
            not settled within 30 days of one Party&apos;s written notice of it, only the courts at Indore,
            Madhya Pradesh, will have exclusive jurisdiction.
          </P>

          <H>16. General Provisions and Stamp Duty</H>
          <L
            items={[
              <><b>Entire agreement:</b> This Agreement, together with the End User Agreement, is the complete understanding between the Parties on its subject and overrides all earlier emails, messages and verbal promises.</>,
              <><b>Amendments:</b> This Agreement can be changed only by a written document signed by both Parties.</>,
              <><b>Assignment:</b> Neither Party may assign this Agreement or its rights without the other&apos;s written consent.</>,
              <><b>Notices:</b> Notices must be in writing and sent to the addresses in this Agreement, or by email to an address a Party has given for the purpose, and are treated as received on delivery.</>,
              <><b>Force majeure:</b> Neither Party is liable for delay or failure caused by events beyond its reasonable control, such as natural disasters, government action, or major internet or server outages.</>,
              <><b>Severability and waiver:</b> If any part of this Agreement is held invalid, the rest remains valid. A Party&apos;s delay in enforcing a right is not a waiver of it.</>,
              <><b>Counterparts:</b> This Agreement may be signed in counterparts, each of which is an original.</>,
              <><b>Stamp duty:</b> This Agreement will be executed on non-judicial stamp paper of the value required under the applicable stamp law of Madhya Pradesh. Stamp duty and any registration charges will be borne equally by both Parties.</>,
            ]}
          />

          <H>17. Execution</H>
          <P>
            This Agreement is signed for the Company by its authorized signatory, Mr. Mukesh Singh
            Gehlot, Founder &amp; CEO, Neuralnetics Technologies Pvt. Ltd., Indore. The Partner accepts
            this Agreement by signing it, by confirming acceptance in writing (email or WhatsApp is
            enough), or by starting to use the Integration.
          </P>
        </div>
      </div>
    </section>
  );
};

export default AllPartnershipAgreement;