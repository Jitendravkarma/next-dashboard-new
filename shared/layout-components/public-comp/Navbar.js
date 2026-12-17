"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/shared/userContext/userContext";
import { basePath } from "@/next.config";

export default function Header() {
  const { isAuthenticated, handleSignOut, isLoading, logo } = useUserContext()
  const { pathname, push } = useRouter()
  const menus = [
    { title: "home", url: "/" },
    { title: "tools", url: "/services" },
    { title: "CRM", url: "/CRM" },
    { title: "pricing", url: "/pricing" },
    // { title: "User Manual", url: "/user-manual" },
    // { title: "Contact", url: "/contact" },
    { title: "sign in", url: "/signin" },
    { title: isAuthenticated ? "Download Now" : "Start a Free Trial", url: isAuthenticated ? "/downloads" : "/signup/" }
  ];
  const crmMainMenus = [
    {
      title : "Justdial CRM", 
      url: "/services/justdial-CRM", 
      subLinks: [], 
      category: false
    },
    // {
    //   title : "Google Ads CRM", 
    //   url: "/services/googleAdsCrm", 
    //   subLinks: [], 
    //   category: false
    // },
    {
      title : "India Mart CRM", 
      url: "/services/indiaMart-CRM", 
      subLinks: [], 
      category: false,
    },
    {
      title : "Google Ads CRM", 
      url: "/services/googleAdsCrm", 
      subLinks: [], 
      category: false
    },
    {
      title : "Meta Ads CRM", 
      url: "/services/meta-Ads-CRM", 
      subLinks: [], 
      category: false
    },
    {
      title : "Custom Lead CRM", 
      url: "/services/custom-lead-upload", 
      subLinks: [], 
      category: false
    }
  ]
  const pricingMenus = [
    {
      title : "Single Licence Plan", 
      url: "/single-licence-plan", 
      subLinks: [], 
      category: false,
    },
    {
      title : "Reseller Plan", 
      url: "/reseller-plan", 
      subLinks: [], 
      category: false
    }
  ]
  const oldmainMenus = [
    {
      title : "Live Tools", 
      url: "", 
      subLinks: [
        {
         title : "Live Website Lead Generation", 
         url: "/services/live-website-scraping", 
         deepLinks: [],
         category: false,
        },
        {
          title : "Live Website Data", 
          url: "/services/live-website-data",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "Search Engine Lead Generation Tool", 
      url: "", 
      subLinks: [
        {
          title: "Bing Search Lead Generation Tool",
          url: "/services/bing-search-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "Google Search Lead Generation Tool",
          url: "/services/google-search-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "Yahoo Search Lead Generation Tool",
          url: "/services/yahoo-search-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "DuckDuckGo Search Lead Generation Tool",
          url: "/services/duckduckgo-search-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "Google Map Lead Generation Tool",
          url: "/services/google-map-scraper/",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "Social Media Lead Generation Tool", 
      url: "", 
      subLinks: [
        {
          title: "facebook Lead Generation Tool",
          url: "/services/facebook-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "youtube lead generation tool",
          url: "/services/youtube-scraper",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "B2B Directory Lead Generation Tool",
      url: "",
      subLinks:[
        {
          title:"IndiaMart Lead Generation Tool",
          url:"/services/indiamart-scraper",
          deepLinks: [],
          category: false,
        },
        {
          title:"JustDial Lead Generation Tool",
          url:"/services/justdial-scraper",
          deepLinks: [],
          category: false,
        },
        {
          title:"Sulekha Lead Generation Tool",
          url:"/services/sulekha-scraper",
          deepLinks: [],
          category: false,
        },
        {
          title:"TradeIndia Lead Generation Tool",
          url:"/services/tradeindia-scraper",
          deepLinks: [],
          category: false,
        },
        {
          title:"ExportersIndia Lead Generation Tool",
          url:"/services/exportersindia-scraper",
          deepLinks: [],
          category: false,
        }
      ],
      category:true
    },
    {
      title:"Bulk Contact Lead Generation Tool",
      url:"",
      subLinks: [
        {
          title:"Email Lead Generation Tool",
          url:"/services/email-scraper",
          deepLinks: [],
          category: false,
        },
        {
          title:"Phone Number Lead Generation Tool",
          url:"/services/phone-scraper",
          deepLinks: [],
          category: false,
        }
      ],
      category:true
    },
    {
      title : "Lead Generation Tools", 
      url: "", 
      subLinks: [
        {
          title: "Website Lead Generation Tool",
          url: "/services/website-data-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "Business Directory Lead Generation Tool",
          url: "/services/business-directory-scraper/",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "File lead generation tools", 
      url: "/services/document-data-scraper", 
      subLinks: [
        {
          title: "Document lead generation tool",
          url: "/services/document-data-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title: "image lead generation tool",
          url: "/services/image-data-scraper/",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "whois domain database", 
      url: "/services/whois-database", 
      subLinks: [], 
      category: false
    }
  ]
  
  const mainMenus = [
    {
      title : "Lead Generation Mining", 
      url: "", 
      subLinks: [
        {
         title : "Search Engine Lead Generation Tool", 
         url: "/services/search-engine-scraper", 
         deepLinks: [],
         category: false,
        },
        {
          title : "Social Media Lead Generation Tool", 
          url: "/services/social-media-scraper", 
          deepLinks: [],
          category: false,
        },
        {
          title : "Google Map Lead Generation Tool", 
          url: "/services/google-map-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title : "Ad Library Lead Generation Tool", 
          url: "/services/facebook-ad-library", 
          deepLinks: [],
          category: false,
        },
        {
          title : "Ecommerce Lead Generation Tool", 
          url: "/services/ecommerce-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title : "Job Portal Lead Generation Tool", 
          url: "/services/job-portal-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title : "Global Directory Lead Generation Tool", 
          url: "/services/global-directory-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title : "WhatsApp Group Lead Generation Tool", 
          url: "/services/whatsapp-group-scraper/",
          deepLinks: [],
          category: false,
        },
        {
          title : "Real Estate Lead Generation Tool", 
          url: "/services/real-estate-scraper/",
          deepLinks: [],
          category: false,
        }
      ], 
      category: true
    },
    {
      title : "Data Extraction", 
      url: "", 
      subLinks: [
         {
          title : "B2B Directory Lead Generation Tool",
          url: "",
          deepLinks:[
            {
              title:"MLMDiary Lead Generation Tool",
              url:"/services/mlmdiary-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"IndiaMart Lead Generation Tool",
              url:"/services/indiamart-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"JustDial Lead Generation Tool",
              url:"/services/justdial-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"Sulekha Lead Generation Tool",
              url:"/services/sulekha-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"TradeIndia Lead Generation Tool",
              url:"/services/tradeindia-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"ExportersIndia Lead Generation Tool",
              url:"/services/exportersindia-scraper",
              deepLinks: [],
              category: false,
            }
          ],
          category:true
        },
        {
          title:"Corporate Registries",
          url:"",
          deepLinks: [
            {
              title:"MSME Company",
              url:"/services/msme-company",
              deepLinks: [],
              category: false,
            },
            {
              title:"Company Lead Generation Tool",
              url:"/services/company-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"Pvt Ltd Lead Generation Tool",
              url:"/services/pvt-ltd-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"GST No Lead Generation Tool",
              url:"/services/gst-no-scraper",
              deepLinks: [],
              category: false,
            },
          ],
          category:true
        },
        {
          title:"Bulk Contact Lead Generation Tool",
          url:"",
          deepLinks: [
            {
              title:"Email Lead Generation Tool",
              url:"/services/email-scraper",
              deepLinks: [],
              category: false,
            },
            {
              title:"Phone Number Lead Generation Tool",
              url:"/services/phone-scraper",
              deepLinks: [],
              category: false,
            }
          ],
          category:true
        },
        {
          title : "Lead Generation Tools", 
          url: "", 
          deepLinks: [
            {
              title: "Website Lead Generation Tool",
              url: "/services/website-data-scraper/",
              deepLinks: [],
              category: false,
            },
            {
              title: "Business Directory Lead Generation Tool",
              url: "/services/business-directory-scraper/",
              deepLinks: [],
              category: false,
            }
          ], 
          category: true
        },
        {
          title : "File lead generation tools", 
          url: "/services/document-data-scraper", 
          deepLinks: [
            {
              title: "Document lead generation tool",
              url: "/services/document-data-scraper/",
              deepLinks: [],
              category: false,
            },
            {
              title: "image lead generation tool",
              url: "/services/image-data-scraper/",
              deepLinks: [],
              category: false,
            }
          ], 
          category: true
        },
      ], 
      category: true
    },
    {
      title : "Verifications", 
      url: "", 
      subLinks: [
        {
          title: "Phone Numbers",
          url: "/services/phone-verification/",
          deepLinks: [],
          category: false,
        },
        {
          title: "WhatsApp Numbers",
          url: "/services/whatsapp-verification/",
          deepLinks: [],
          category: false,
        },
        {
          title: "Email Addresses",
          url: "/services/email-verification/",
          deepLinks: [],
          category: false,
        },
      ], 
      category: true
    },
    {
      title : "Utilities", 
      url: "", 
      subLinks: [
          {
            title : "Live Tools", 
            url: "", 
            deepLinks: [
              {
              title : "Live Website Lead Generation", 
              url: "/services/live-website-scraping", 
              },
              {
                title : "Live Website Data", 
                url: "/services/live-website-data",
              }
            ], 
            category: true
          },
         {
          title : "whois domain database", 
          url: "/services/whois-database", 
          deepLinks: [], 
          category: false
        }
      ], 
      category: true
    },
  ]

  const [ subMenus, setSubMenus ] = useState({title: "", menus: []})
  const [ deepMenus, setDeepMenus ] = useState({title: "", menus: []})

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCrmDropdownOpen, setIsCrmDropdownOpen] = useState(false);
  const [isPricingOpen, setIsPrcingOpen] = useState(false);
  const [isEcommerceDropdownOpen, setIsEcommerceDropdownOpen] = useState(false);
  const [isSocialMediaDropdownOpen, setIsSocialMediaDropdownOpen] =
    useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsDropdownOpen(false); // Close dropdown when menu is toggled
    setIsEcommerceDropdownOpen(false); // Close dropdown when menu is toggled
    setIsSocialMediaDropdownOpen(false); // Close dropdown when menu is toggled
  };

  const toggleDropdown = (tool_name) => {
    if(tool_name === "crm") {
      setIsCrmDropdownOpen(!isCrmDropdownOpen)
      setIsDropdownOpen(false)
    }
    else {
      setIsDropdownOpen(!isDropdownOpen)
      setIsCrmDropdownOpen(false)
    };
    if(isPricingOpen) setIsPrcingOpen(!isPricingOpen);
  };
  const toggleDropdown2 = () => {
    setIsCrmDropdownOpen(!isCrmDropdownOpen);
    if(isDropdownOpen)
    {setIsDropdownOpen(!isDropdownOpen);};
    if(isPricingOpen) setIsPrcingOpen(!isPricingOpen);
  }
  const toggleDropdown3 = () => {
    setIsPrcingOpen(!isPricingOpen);
    if(isDropdownOpen)
    {setIsDropdownOpen(!isDropdownOpen);};
    if(isCrmDropdownOpen){
      setIsCrmDropdownOpen(!isCrmDropdownOpen);
    }
  }

  const showSubMenu = (title, menus)=>{
    setSubMenus({title, menus})
  }
  
  const showDeepMenu = (title, menus)=> setDeepMenus({title, menus});

  function handleLogout() {
    handleSignOut();
    push('/signin');
    window.location.reload()
  }

  // Close mobile menu when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
        setIsDropdownOpen(false); // Close dropdown when clicking outside
        setIsEcommerceDropdownOpen(false);
        setIsSocialMediaDropdownOpen(false);
        setSubMenus({title: "", menus: []})
        setDeepMenus({title: "", menus: []})
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={menuRef}
      className="bg-white text-black shadow-md sticky top-0 z-40 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <div className="text-xl font-semibold">
              <Link className="responsive-logo-dark" href={"/"} aria-label="Brand">
                <img src={`${process.env.NODE_ENV === "production" ? basePath : ""}${logo.dark}`} alt="logo" className="w-36 mx-auto" />
              </Link>
          </div>

          {/* Desktop Navigation */}
          {/* Desktop Navigation */}
          <nav className="hidden lg:block">
            <ul className="flex space-x-6 capitalize">
              {menus.map(({ title, url }) =>
                (title === "Start a Free Trial" || title === "Download Now") ? (
                  <li key={url}>
                    <Link
                      href={url}
                      className="bg-blue-500 hover:bg-blue-600 text-sm text-white font-medium py-3 px-4 rounded-md"
                    >
                      {title}
                    </Link>
                  </li>
                ) : title === "tools" ? (
                  <li key={url} className="relative z-50">
                    {/* Lead Generation menu with dropdown */}
                    <button
                      onClick={toggleDropdown}
                      className="flex items-center space-x-1 nav-link hover:text-blue-500"
                    >
                      <span>Lead Generation Services</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDropdownOpen ? "transform rotate-180" : ""
                        }`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isDropdownOpen && (
                      <div className="rounded-md absolute left-0 mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                        <ul>
                          {
                            mainMenus.map(({title, url, category, subLinks}, ind)=>(
                              <li key={ind}>
                                {
                                  category ? 
                                  <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 p-2 flex justify-between cursor-pointer">
                                      <span>{title}</span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        className={`w-4 h-4 transition-transform duration-200 ${
                                          subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                        }`}
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="2"
                                          d="M19 9l-7 7-7-7"
                                        />
                                      </svg>
                                      {
                                        (subMenus.menus.length > 0 && subMenus.title === title) &&
                                        <div className="rounded-md absolute -right-52 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                          <ul>
                                            {
                                              subMenus.menus.map((link, ind)=>(
                                                <>
                                                {
                                                  !link.category ?
                                                  <li key={ind}>
                                                    <Link
                                                      href={link.url}
                                                      className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                    >
                                                      {link.title}
                                                    </Link>
                                                  </li>
                                                  :
                                                  <button onClick={()=>showDeepMenu(link.title, link.deepLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 p-2 flex justify-between cursor-pointer">
                                                    <span>{link.title}</span>
                                                    <svg
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      fill="none"
                                                      viewBox="0 0 24 24"
                                                      stroke="currentColor"
                                                      className={`w-4 h-4 transition-transform duration-200 ${
                                                        deepMenus.title === link.title ? "transform rotate-0" : "-rotate-90"
                                                      }`}
                                                    >
                                                      <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M19 9l-7 7-7-7"
                                                      />
                                                    </svg>
                                                    {
                                                      (deepMenus.menus.length > 0 && deepMenus.title === link.title) &&
                                                      <div className="rounded-md absolute -right-36 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                                        <ul>
                                                          {
                                                            deepMenus.menus.map((link, ind)=>(
                                                              <li key={ind}>
                                                                <Link
                                                                  href={link.url}
                                                                  className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                                >
                                                                  {link.title}
                                                                </Link>
                                                              </li>
                                                            ))
                                                          }
                                                        </ul>
                                                      </div>
                                                    }
                                                  </button>
                                                }
                                                
                                                </>
                                              ))
                                            }
                                          </ul>
                                        </div>
                                      }
                                  </button>
                                  :
                                  <Link
                                    href={url}
                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                  >
                                    {title}
                                  </Link>
                                }
                              </li>
                            ))
                          }
                        </ul>
                      </div>
                    )}
                  </li>
                ) : title === "CRM" ? (
                  <li key={url} className="relative z-50">
                    {/* Lead Generation menu with dropdown */}
                    <button
                      onClick={toggleDropdown2}
                      className="flex items-center space-x-1 nav-link hover:text-blue-500"
                    >
                      <span>CRM Services</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isCrmDropdownOpen ? "transform rotate-180" : ""
                        }`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isCrmDropdownOpen && (
                      <div className="rounded-md absolute left-0 mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                        <ul>
                          {
                            crmMainMenus.map(({title, url, category, subLinks}, ind)=>(
                              <li key={ind}>
                                {
                                  category ? 
                                  <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 p-2 flex justify-between cursor-pointer">
                                      <span>{title}</span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        className={`w-4 h-4 transition-transform duration-200 ${
                                          subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                        }`}
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="2"
                                          d="M19 9l-7 7-7-7"
                                        />
                                      </svg>
                                      {
                                        (subMenus.menus.length > 0 && subMenus.title === title) &&
                                        <div className="rounded-md absolute -right-52 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                          <ul>
                                            {
                                              subMenus.menus.map((link, ind)=>(
                                                <li key={ind}>
                                                  <Link
                                                    href={link.url}
                                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                  >
                                                    {link.title}
                                                  </Link>
                                                </li>
                                              ))
                                            }
                                          </ul>
                                        </div>
                                      }
                                  </button>
                                  :
                                  <Link
                                    href={url}
                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                  >
                                    {title}
                                  </Link>
                                }
                              </li>
                            ))
                          }
                        </ul>
                      </div>
                    )}
                  </li>
                ) : title === "pricing" ? (
                  <li key={url} className="relative z-50">
                    <button
                      onClick={toggleDropdown3}
                      className="flex items-center space-x-1 nav-link hover:text-blue-500"
                    >
                      <span>Pricing</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isPricingOpen ? "transform rotate-180" : ""
                        }`}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {isPricingOpen && (
                      <div className="rounded-md absolute left-0 mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                        <ul>
                          {
                            pricingMenus.map(({title, url, category, subLinks}, ind)=>(
                              <li key={ind}>
                                {
                                  category ? 
                                  <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 p-2 flex justify-between cursor-pointer">
                                      <span>{title}</span>
                                      <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        className={`w-4 h-4 transition-transform duration-200 ${
                                          subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                        }`}
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="2"
                                          d="M19 9l-7 7-7-7"
                                        />
                                      </svg>
                                      {
                                        (subMenus.menus.length > 0 && subMenus.title === title) &&
                                        <div className="rounded-md absolute -right-52 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                          <ul>
                                            {
                                              subMenus.menus.map((link, ind)=>(
                                                <li key={ind}>
                                                  <Link
                                                    href={link.url}
                                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                  >
                                                    {link.title}
                                                  </Link>
                                                </li>
                                              ))
                                            }
                                          </ul>
                                        </div>
                                      }
                                  </button>
                                  :
                                  <Link
                                    href={url}
                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                  >
                                    {title}
                                  </Link>
                                }
                              </li>
                            ))
                          }
                        </ul>
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={url}>
                  {
                    (isAuthenticated && title === "sign in") ? 
                    <button onClick={handleLogout} className={`nav-link text-gray-800 hover:text-blue-500`}>
                      Logout
                    </button>
                    :
                    <Link href={url} className={`nav-link ${pathname === title ? "text-blue-500" : "text-gray-800"} hover:text-blue-500`}>
                      {title}
                    </Link>
                  }
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Mobile Hamburger Icon */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              aria-label="Open menu"
              className="text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 bg-white bg-opacity-90 z-50 ${
          isMenuOpen ? "block" : "hidden"
        }`}
        ref={menuRef}
      >
        <div className="flex justify-end p-6 submenu">
          <button
            onClick={toggleMenu}
            aria-label="Close menu"
            className="text-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <ul className="flex flex-col space-y-5 px-5 text-black">
          {menus.map(({ title, url }) =>
            (title === "Start a Free Trial" || title === "Download Now") ? (
              <li key={url}>
                <Link
                  href={url}
                  className="inline-block bg-blue-500 hover:bg-blue-600 lg:text-sm text-xs text-white font-medium py-3 px-4 rounded-md text-center"
                >
                  {title}
                </Link>
              </li>
            ) : title === "tools" ? (
              <li key={url} className="border-bottom relative">
                <button
                  onClick={()=>toggleDropdown("tools")}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                  className="font-normal flex items-center space-x-1 text-black cursor-pointer capitalize"
                >
                  <span>Tools & Services</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDropdownOpen ? "transform rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isDropdownOpen && (
                  <div className="bg-white shadow-lg rounded-md py-2 transition-all duration-300 w-full">
                    <ul>
                      {
                        mainMenus.map(({title, url, category, subLinks}, ind)=>(
                          <li key={ind}>
                            {
                              category ? 
                              <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 px-4 py-2 flex justify-between cursor-pointer">
                                  <span>{title}</span>
                                  <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      className={`w-4 h-4 transition-transform duration-200 ${
                                        subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                      }`}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  {
                                    (subMenus.menus.length > 0 && subMenus.title === title) &&
                                    <div className="rounded-md absolute left-4 top-4 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                      <ul>
                                        {
                                          subMenus.menus.map((link, ind)=>(
                                            <>
                                              {
                                                !link.category ?
                                                <li key={ind}>
                                                  <Link
                                                    href={link.url}
                                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                  >
                                                    {link.title}
                                                  </Link>
                                                </li>
                                                :
                                                <>
                                                  <button onClick={()=>showDeepMenu(link.title, link.deepLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 px-4 py-2 flex justify-between cursor-pointer">
                                                    <span>{link.title}</span>
                                                    <svg
                                                      xmlns="http://www.w3.org/2000/svg"
                                                      fill="none"
                                                      viewBox="0 0 24 24"
                                                      stroke="currentColor"
                                                      className={`w-4 h-4 transition-transform duration-200 ${
                                                        deepMenus.title === link.title ? "transform rotate-0" : "-rotate-90"
                                                      }`}
                                                    >
                                                      <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M19 9l-7 7-7-7"
                                                      />
                                                    </svg>
                                                    {
                                                      (deepMenus.menus.length > 0 && deepMenus.title === link.title) &&
                                                      <div className="rounded-md absolute left-28 top-4 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                                        <ul>
                                                          {
                                                            deepMenus.menus.map((link, ind)=>(
                                                              <>
                                                                <li key={ind}>
                                                                  <Link
                                                                    href={link.url}
                                                                    className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                                                  >
                                                                    {link.title}
                                                                  </Link>
                                                                </li>
                                                              </>
                                                            ))
                                                          }
                                                        </ul>
                                                      </div>
                                                    }
                                                  </button>
                                                </>
                                              }
                                            </>
                                          ))
                                        }
                                      </ul>
                                    </div>
                                  }
                              </button>
                              :
                              <Link
                                href={url}
                                className="capitalize block px-4 py-2 text-black hover:bg-gray-100 text-sm font-light"
                              >
                                {title}
                              </Link>
                            }
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                )}
              </li>
            ) : title === "CRM" ? (
              <li key={url} className="border-bottom relative">
                <button
                  onClick={()=>toggleDropdown("crm")}
                  aria-expanded={isCrmDropdownOpen}
                  aria-haspopup="true"
                  className="font-normal flex items-center space-x-1 text-black cursor-pointer capitalize"
                >
                  <span>CRM Solutions</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isCrmDropdownOpen ? "transform rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isCrmDropdownOpen && (
                  <div className="bg-white shadow-lg rounded-md py-2 transition-all duration-300 w-full">
                    <ul>
                      {
                        crmMainMenus.map(({title, url, category, subLinks}, ind)=>(
                          <li key={ind}>
                            {
                              category ? 
                              <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 px-4 py-2 flex justify-between cursor-pointer">
                                  <span>{title}</span>
                                  <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      className={`w-4 h-4 transition-transform duration-200 ${
                                        subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                      }`}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  {
                                    (subMenus.menus.length > 0 && subMenus.title === title) &&
                                    <div className="rounded-md absolute left-4 top-4 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                      <ul>
                                        {
                                          subMenus.menus.map((link, ind)=>(
                                            <li key={ind}>
                                              <Link
                                                href={link.url}
                                                className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                              >
                                                {link.title}
                                              </Link>
                                            </li>
                                          ))
                                        }
                                      </ul>
                                    </div>
                                  }
                              </button>
                              :
                              <Link
                                href={url}
                                className="capitalize block px-4 py-2 text-black hover:bg-gray-100 text-sm font-light"
                              >
                                {title}
                              </Link>
                            }
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                )}
              </li>
            ) : title === "pricing" ? (
              <li key={url} className="border-bottom relative">
                <button
                  onClick={()=>toggleDropdown3("crm")}
                  aria-expanded={isPricingOpen}
                  aria-haspopup="true"
                  className="font-normal flex items-center space-x-1 text-black cursor-pointer capitalize"
                >
                  <span>Pricing</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isPricingOpen ? "transform rotate-180" : ""
                    }`}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isPricingOpen && (
                  <div className="bg-white shadow-lg rounded-md py-2 transition-all duration-300 w-full">
                    <ul>
                      {
                        pricingMenus.map(({title, url, category, subLinks}, ind)=>(
                          <li key={ind}>
                            {
                              category ? 
                              <button onClick={()=>showSubMenu(title, subLinks)} className="w-full relative header-submenu-item rounded-sm hover:bg-gray-100 px-4 py-2 flex justify-between cursor-pointer">
                                  <span>{title}</span>
                                  <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      className={`w-4 h-4 transition-transform duration-200 ${
                                        subMenus.title === title ? "transform rotate-0" : "-rotate-90"
                                      }`}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                      />
                                    </svg>
                                  {
                                    (subMenus.menus.length > 0 && subMenus.title === title) &&
                                    <div className="rounded-md absolute left-4 top-4 capitalize text-start mt-5 border border-gray-300 bg-white shadow-md w-60 p-2 z-50 header-submenu">
                                      <ul>
                                        {
                                          subMenus.menus.map((link, ind)=>(
                                            <li key={ind}>
                                              <Link
                                                href={link.url}
                                                className="header-submenu-item rounded-sm hover:bg-gray-100 p-2 block"
                                              >
                                                {link.title}
                                              </Link>
                                            </li>
                                          ))
                                        }
                                      </ul>
                                    </div>
                                  }
                              </button>
                              :
                              <Link
                                href={url}
                                className="capitalize block px-4 py-2 text-black hover:bg-gray-100 text-sm font-light"
                              >
                                {title}
                              </Link>
                            }
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                )}
              </li>
            ) : (
              <li className="border-bottom" key={url}>
                {
                  isAuthenticated && title === "sign in" ?
                  <button onClick={handleLogout} className="nav-link font-semibold">
                    Logout
                  </button>
                  :
                  <Link href={url} className="nav-link capitalize">
                    {title}
                  </Link>
                }
              </li>
            )
          )}
        </ul>
      </div>
    </header>
  );
}
