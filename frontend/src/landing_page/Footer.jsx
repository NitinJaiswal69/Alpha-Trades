import { Bird, BotMessageSquare, Play, MessageCircleMore } from "lucide-react";

function Footer() {
  // Reusable Link Class
  const linkClass = "text-secondary text-decoration-none";

  // Navigation Link Data Sets
  const companyLinks = [
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Referral programme", href: "/referral" },
    { label: "Careers", href: "/careers" },
    { label: "Alpha.tech", href: "/tech" },
    { label: "Press & media", href: "/press" },
    { label: "Alpha Cares", href: "/cares" },
  ];

  const supportLinks = [
    { label: "Contact us", href: "/contact" },
    { label: "Support portal", href: "/support" },
    { label: "How to file a complaint?", href: "/complaints" },
    { label: "Status of your complaints", href: "/status" },
    { label: "Bulletin", href: "/bulletin" },
    { label: "Circular", href: "/circular" },
    { label: "A-Connect blog", href: "/blog" },
    { label: "Downloads", href: "/downloads" },
  ];

  const accountLinks = [
    { label: "Open demat account", href: "/open-account" },
    { label: "Minor demat account", href: "/minor" },
    { label: "NRI demat account", href: "/nri" },
    { label: "HUF demat account", href: "/huf" },
    { label: "Commodity", href: "/commodity" },
    { label: "Dematerialisation", href: "/demat" },
    { label: "Fund transfer", href: "/funds" },
    { label: "MTF", href: "/mtf" },
  ];

  const bottomQuickLinks = [
    { label: "NSE", href: "/nse" },
    { label: "BSE", href: "/bse" },
    { label: "MSEI", href: "/msei" },
    { label: "Terms & conditions", href: "/terms" },
    { label: "Policies & procedures", href: "/policies" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Disclosure", href: "/disclosure" },
    { label: "For investor's attention", href: "/investors" },
    { label: "Investor charter", href: "/charter" },
    { label: "Sitemap", href: "/sitemap" },
  ];


  return (
    <footer className="border-top mt-4 bg-light">
      <div className="container py-5">
        {/* Navigation Links Grid */}
        <div className="row g-4 mb-5">
          {/* Logo & Copyright Column */}
          <div className="col-12 col-md-3">
            <img
              src="media/logo.png"
              alt="Alpha Logo"
              className="mb-3"
              style={{ width: "130px", height: "auto" }}
            />
            <p className="text-secondary small mb-0">
              &copy; 2010 - 2026, Alpha Broking Ltd. All rights reserved.
            </p>
            <div className="d-flex align-items-center gap-3 pb-3 border-bottom">
              <a href="#" className={linkClass}>
                <Bird />
              </a>
              <a href="#" className={linkClass}>
                <BotMessageSquare />
              </a>
              <a href="#" className={linkClass}>
                <Play />
              </a>
              <a href="#" className={linkClass}>
                <MessageCircleMore />
              </a>
            </div>
            <div className="m-4">
              <a href="">
                <img src="media\appstoreBadge.svg" alt="appstoreImage"/>
              </a>
              <a href="">
                <img src="media\googlePlayBadge.svg" alt="playstoreImage" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3 text-dark">Company</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3 text-dark">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {supportLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Column */}
          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3 text-dark">Account</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {accountLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimers */}
        <div className="text-muted small my-4 lh-sm">
          <p className="mb-2">
            Alpha Broking Ltd.: Member of{" "}
            <a
              href="https://www.nseindia.com"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} fw-semibold`}
            >
              NSE
            </a>
            ,{" "}
            <a
              href="https://www.bseindia.com"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} fw-semibold`}
            >
              BSE
            </a>
            ,{" "}
            <a
              href="https://www.mcxindia.com"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} fw-semibold`}
            >
              MCX
            </a>{" "}
            &amp;{" "}
            <a
              href="https://www.msei.in"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} fw-semibold`}
            >
              MSEI
            </a>{" "}
            –{" "}
            <a
              href="https://www.sebi.gov.in"
              target="_blank"
              rel="noreferrer"
              className={`${linkClass} fw-semibold`}
            >
              SEBI
            </a>{" "}
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Alpha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019
            Registered Address: Alpha Broking Ltd., #153/154, 4th Cross, Dollars
            Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru
            - 560078, Karnataka, India. For any complaints pertaining to
            securities broking please write to{" "}
            <a href="mailto:complaints@alpha.com" className={linkClass}>
              complaints@alpha.com
            </a>
            , for DP related to{" "}
            <a href="mailto:dp@alpha.com" className={linkClass}>
              dp@alpha.com
            </a>
            . Please ensure you carefully read the{" "}
            <a href="/risk-disclosure" className={linkClass}>
              Risk Disclosure Document
            </a>{" "}
            as prescribed by SEBI | ICF
          </p>

          <p className="mb-2">
            Procedure to file a complaint on{" "}
            <a
              href="https://scores.sebi.gov.in"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              SEBI SCORES
            </a>
            : Register on SCORES portal. Mandatory details for filing complaints
            on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of the grievances.
          </p>

          <p className="mb-2">
            <a href="/odr" className={linkClass}>
              Smart Online Dispute Resolution
            </a>{" "}
            |{" "}
            <a href="/grievances" className={linkClass}>
              Grievances Redressal Mechanism
            </a>
          </p>

          <p className="mb-2">
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p className="mb-2">
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by{" "}
            <a
              href="https://nsdl.co.in"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              NSDL
            </a>
            /
            <a
              href="https://www.cdslindia.com"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              CDSL
            </a>{" "}
            every month.
          </p>

          <p className="mb-2">
            India's largest broker based on networth as per NSE.{" "}
            <a
              href="https://www.nseindia.com"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              NSE broker factsheet
            </a>
          </p>

          <p className="mb-2">
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly from
            Exchange/Depositories on your mobile/email at the end of the day.
            Issued in the interest of investors.{" "}
            <a href="/kyc-info" className={linkClass}>
              KYC
            </a>{" "}
            is one time exercise while dealing in securities markets - once KYC
            is done through a SEBI registered intermediary (broker, DP, Mutual
            Fund etc.), you need not undergo the same process again when you
            approach another intermediary." Dear Investor, if you are
            subscribing to an IPO, there is no need to issue a cheque. Please
            write the Bank account number and sign the IPO application form to
            authorize your bank to make payment in case of allotment. In case of
            non allotment the funds will remain in your bank account. As a
            business we don't give stock tips, and have not authorized anyone to
            trade on behalf of others. If you find anyone claiming to be part of
            Alpha and offering such services, please{" "}
            <a href="/support" className={linkClass}>
              create a ticket here
            </a>
            .
          </p>

          <p className="mb-2">
            *Customers availing insurance advisory services offered by{" "}
            <a
              href="https://joinditto.in"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Ditto
            </a>{" "}
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>

          <p className="mb-0">
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Alpha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely as a
            distributor for these products. Any disputes arising with respect to
            such distribution activity will not have access to SEBI SCORES/ODR,
            Exchange Investor Grievance Redressal Forum, or Arbitration
            mechanism. Fixed deposits are regulated by the{" "}
            <a
              href="https://www.rbi.org.in"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Reserve Bank of India (RBI)
            </a>
            .
          </p>
        </div>

        {/* Bottom Horizontal Quick Links */}
        <div className="pt-3 border-top d-flex flex-wrap justify-content-center gap-3 gap-md-4 small">
          {bottomQuickLinks.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
