
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useUserContext } from "@/shared/userContext/userContext";
import { basePath } from "@/next.config";
import EnquiryFormModal from "./Enquiry";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathName = usePathname();

  const {
    logo,
    resellerContactInfo,
    dynamicSocialLinks,
  } = useUserContext();

  const [showGoTop, setShowGoTop] = useState(false);
  const [openEnquiry, setOpenEnquiry] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowGoTop(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setOpenEnquiry(true);
  }, []);

  const closePop = () => setOpenEnquiry(false);

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const footerSections = [
    {
      title: "Popular Tools",
      subtitle: "Explore our solutions",
      icon: "ri-apps-2-line",
      links: [
        { title: "Google Maps Lead Finder", url: "/services/google-map-scraper/" },
        { title: "IndiaMART CRM", url: "/services/indiaMart-CRM/" },
        { title: "JustDial CRM", url: "/services/justdial-CRM/" },
        { title: "IndiaMART Lead Finder", url: "/services/indiamart-scraper/" },
        { title: "JustDial Lead Finder", url: "/services/justdial-scraper/" },
        { title: "Google Search Lead Finder", url: "/services/google-search-scraper/" },
        { title: "Website Contact Finder", url: "/services/website-data-scraper/" },
        { title: "Business Directory Lead Finder", url: "/services/business-directory-scraper/" },
      ],
    },
    {
      title: "Quick Links",
      subtitle: "Everything you need",
      icon: "ri-links-line",
      links: [
        { title: "Sign In", url: "/signin" },
        { title: "Create Account", url: "/signup/" },
        { title: "About Us", url: "/about" },
        { title: "User Manual", url: "/user-manual" },
        { title: "FAQ", url: "/faq" },
        { title: "Contact Us", url: "/contact" },
        { title: "Become a Reseller", url: "/reseller" },
        { title: "Single User Plan", url: "/singleuser" },
      ],
    },
    {
      title: "Agreements",
      subtitle: "Legal information",
      icon: "ri-shield-check-line",
      links: [
        { title: "User Agreement", url: "/user-agreement" },
        { title: "Reseller Agreement", url: "/reseller-agreement" },
        { title: "Partner Agreement", url: "/partner-agreement" },
        { title: "Privacy Policy", url: "/legal-policy" },
        { title: "Terms & Conditions", url: "/legal-terms" },
      ],
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: dynamicSocialLinks?.facebook,
      icon: "ri-facebook-fill",
      color: "hover:bg-[#1877F2]",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/designcollection.in/",
      icon: "ri-instagram-line",
      color: "hover:bg-[#E4405F]",
    },
    {
      name: "YouTube",
      url: dynamicSocialLinks?.youtube,
      icon: "ri-youtube-fill",
      color: "hover:bg-[#FF0000]",
    },
    {
      name: "LinkedIn",
      url: dynamicSocialLinks?.linkedin,
      icon: "ri-linkedin-fill",
      color: "hover:bg-[#0A66C2]",
    },
  ];

  const phone = resellerContactInfo?.phone || "";
  const cleanPhone = phone.replace(/[\s()\-\+]/g, "");

  return (
    <>
      {/* Enquiry Modal */}
      {(openEnquiry && pathName !== "/downloads/" && pathName !== "/user-agreement/" && pathName !== "/reseller-agreement/" && pathName !== "/signin/" && pathName !== "/signup/")&& (
        <EnquiryFormModal closePop={closePop} />
      )}

      {/* ================= FOOTER ================= */}
      <footer
        className="bg-gray-50 text-gray-800"
        style={{ borderTop: "1px solid #e5e7eb" }}
      >
        <div className="p-7" style={{ maxWidth: "80rem", margin: "0 auto" }}>

          {/* Footer Main */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 lg:gap-8 py-3">

            {/* BRAND COLUMN */}
            <div className="col-span-1 md:col-span-5">
              <Link href="/" aria-label="Scrape Genius Home">
                <img
                  src={`${process.env.NODE_ENV === "production" ? basePath : ""}${logo.dark}`}
                  alt="Scrape Genius"
                  className="w-44"
                />
              </Link>

              <p className="mt-6 text-sm text-gray-500" style={{ lineHeight: 1.75, maxWidth: "24rem" }}>
                Scrape Genius is a powerful B2B lead generation
                platform that helps businesses discover verified
                leads from Google Maps, IndiaMART, JustDial and
                websites, while managing every enquiry through
                one smart CRM.
              </p>

              {/* Social Media */}
              <div className="mt-6">
                <h4 className="text-sm font-bold text-gray-900 mb-4">
                  Connect With Us
                </h4>

                <div className="flex gap-2">
                  {socialLinks
                    .filter((item) => item.url)
                    .map((item) => (
                      <Link
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.name}
                        title={item.name}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-lg transition duration-300 hover:scale-105"
                      >
                        <i className={item.icon} />
                      </Link>
                    ))}
                </div>
              </div>
            </div>

            {/* NAVIGATION COLUMNS */}
            <div className="col-span-1 md:col-span-7 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {footerSections.map((section) => (
                <div key={section.title}>

                  {/* Section Heading */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-200 text-blue-600">
                        <i className={`${section.icon} text-lg`} />
                      </span>

                      <h3 className="text-lg font-bold text-gray-900">
                        {section.title}
                      </h3>
                    </div>

                    <div className="bg-blue-600 rounded-full" style={{ width: 40, height: 2 }} />
                  </div>

                  {/* Links */}
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.url}>
                        <Link
                          href={link.url}
                          className="inline-flex items-center gap-1 text-sm text-gray-500 transition duration-300 hover:scale-105"
                        >
                          <i className="ri-arrow-right-s-line text-blue-600 text-lg" />
                          <span>{link.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>

          </div>

          {/* BOTTOM BAR */}
          <div className="py-3 text-center text-xs" style={{ borderTop: "1px solid #e5e7eb" }}>
            <p className="text-gray-500 mb-1">
              © {new Date().getFullYear()}{" "}
              <Link
                href="https://neuralnetics.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-700 transition"
              >
                Neuralnetics Technologies Pvt. Ltd.
              </Link>
              {" "}All Rights Reserved.
            </p>

            {/* <p className="text-gray-500"><b>GST No:</b> 23BRIPG2840N1ZQ</p> */}
            <p className="text-gray-500">
              <b>D-U-N-S No:</b> 767598718
            </p>
          </div>

        </div>
      </footer>

      {/* ================= FLOATING BUTTONS ================= */}

      {/* Floating Contact and WhatsApp Buttons */}
      <Link
        href={`tel:${resellerContactInfo.phone}`}
        className="fixed z-10 bottom-[4.5rem] xl:bottom-20 left-4 border-4 border-white rounded-md shadow-md flex items-center justify-center overflow-hidden w-12 h-12 hover:scale-110 bg-white transition-all duration-150"
        target="_blank"
        title="Contact Now"
      >
        <Image
          src="/assets/img/call-icons.png"
          alt="Contact Now"
          className="w-8 h-8"
          width={500}
          height={500}
        />
      </Link>
      <Link
        href={`https://wa.me/${resellerContactInfo.phone.replace(/[\s()\-\+]/g, '')}`}
        className="fixed z-10 bottom-4 xl:bottom-6 left-4 border-4 border-white rounded-md shadow-md flex items-center justify-center overflow-hidden w-12 h-12 hover:scale-110 bg-white transition-all duration-150"
        target="_blank"
        title="WhatsApp Now"
      >
        <Image
          src="/assets/img/whatsapp-icons.png"
          alt="WhatsApp Now"
          className="w-8 h-8"
          width={500}
          height={500}
        />
      </Link>

      <button
          className="fixed z-10 bottom-[4.5rem] xl:bottom-20 right-4 border-4 border-blue-500 rounded-md shadow-md flex items-center justify-center overflow-hidden w-12 h-12 hover:bg-blue-500 transition-all duration-150" title="Enquiry Now"
          onClick={()=>setOpenEnquiry(true)}
      >
        <Image src={"https://cdn-icons-png.flaticon.com/128/3719/3719420.png"} alt="Enquiry Now" className="w-8 h-8" width={500} height={500}/>
      </button>

      {/* Scroll to Top Button */}
      {showGoTop && (
        <div
          className="fixed z-10 bottom-4 right-4 bg-blue-500 text-white rounded-md p-2 cursor-pointer shadow-md hover:bg-blue-600 transition duration-150"
          onClick={scrollUp}
        >
          <i className="ri-arrow-up-circle-fill text-3xl"></i>
        </div>
      )}

    </>
  );
}
