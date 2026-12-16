"use client";
import Link from "next/link";

const EnterPricePlan = () => {
  const features = [
    "Unlimited tool access",
    "Custom Customize",
    "Custom integrations",
    // "Dedicated account manager",
    "Priority 24/7 support",
    "API & Webhook Access",
  ];

  return (
    <div className="mt-6 w-full">
      <div className="relative bg-blue-600 rounded-md p-7 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">

          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide mb-4">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
              Need Something Bigger?
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Enterprise Solution
            </h2>

            <p className="text-sm text-white mb-6">
              Get a customized solution designed for your organization's
              unique needs. Scale without limits with our Enterprise plan.
            </p>

            <p className="text-sm text-white mb-1">Enterprise Pricing</p>
            <p className="text-3xl font-extrabold text-white">Custom Pricing</p>
          </div>

          {/* Features */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white mb-3">
              Everything included
            </p>

            <ul className="space-y-2 text-sm text-white">
              {features.map((feature, i) => (
                <li key={i} className="flex gap-2">
                  <span>✔</span> {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gray-50 rounded-md p-7 text-center shadow-lg">
            <i className="ri-building-line text-3xl text-blue-600"></i>

            <h3 className="text-xl font-bold text-gray-900 mb-1">
              Let's Talk Business
            </h3>

            <p className="text-sm text-gray-500 mb-6">
              Contact our team to discuss a plan that fits your requirements.
            </p>

            <Link
              href="/contact"
              className="block text-center w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold transition"
            >
              Contact Sales →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EnterPricePlan;