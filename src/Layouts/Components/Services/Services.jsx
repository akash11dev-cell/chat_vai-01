import Container from "@/Layouts/Sheared/Container/Container";
import React from "react";
// এখানে আমরা মডার্ন কিছু আইকন ইমপোর্ট করছি
import { FiZap, FiShield, FiUsers } from "react-icons/fi";

const services = [
  {
    title: "Instant Messaging",
    description:
      "Experience 50ms delivery speed for all your messages globally.",
    icon: <FiZap className="text-orange-500" />,
    borderColor: "hover:border-orange-500",
    shadowColor: "hover:shadow-orange-100",
    bgColor: "bg-orange-50",
  },
  {
    title: "Secure & Private",
    description:
      "Your data is protected with industry-leading end-to-end encryption.",
    icon: <FiShield className="text-blue-500" />,
    borderColor: "hover:border-blue-500",
    shadowColor: "hover:shadow-blue-100",
    bgColor: "bg-blue-50",
  },
  {
    title: "Group Communities",
    description: "Create groups for your team, friends, and family easily.",
    icon: <FiUsers className="text-green-500" />,
    borderColor: "hover:border-green-500",
    shadowColor: "hover:shadow-green-100",
    bgColor: "bg-green-50",
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center">
          {/* Header Section */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-[#0F172A] tracking-tight mb-8">
              Experience the new <br />
              {/* আপনার ইমেজ অনুযায়ী নিখুঁত গ্রেডিয়েন্ট এখানে */}
              <span className="bg-gradient-to-r from-primary via-[#3B82F680] to-primary bg-clip-text text-transparent ">
                messaging
              </span>
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed">
              Fast. Secure. Beautiful. <br className="hidden md:block" />
              Instant messaging for teams, friends and communities — made for today.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group p-10 rounded-[40px] border-2 border-gray-50 bg-white transition-all duration-500 hover:-translate-y-3 shadow-sm ${service.borderColor} ${service.shadowColor}`}
              >
                {/* Icon Container */}
                <div
                  className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-300`}
                >
                  {service.icon}
                </div>

                {/* Text Content */}
                <h3 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Services;
