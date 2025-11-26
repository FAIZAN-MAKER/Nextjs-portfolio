"use client";

import { motion } from "framer-motion";
import { Shield, ArrowLeft, Lock, Eye, Database, Mail } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PrivacyPolicy() {
  const router = useRouter();

  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or communicate with us. This may include your name, email address, phone number, and any other information you choose to provide."
    },
    {
      icon: Lock,
      title: "How We Use Your Information",
      content: "We use the information we collect to respond to your inquiries, send you updates and newsletters (if you've opted in), improve our services, and communicate with you about projects or collaborations. We will never sell your personal information to third parties."
    },
    {
      icon: Eye,
      title: "Information Sharing",
      content: "We do not share your personal information with third parties except as necessary to provide our services, comply with legal obligations, or protect our rights. We may use trusted service providers who assist us in operating our website and conducting our business."
    },
    {
      icon: Shield,
      title: "Data Security",
      content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #4f46e5 1px, transparent 1px),
                           linear-gradient(to bottom, #4f46e5 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Back Button */}
        <motion.button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-400 hover:text-indigo-400 transition-colors mb-8 group"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-5 h-5 group-hover:animate-pulse" />
          <span>Back</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-6"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-lg">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 p-6 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700"
        >
          <p className="text-gray-300 leading-relaxed">
            At Muhammad Faizan's Portfolio, I respect your privacy and am committed to protecting your personal information.
            This Privacy Policy explains how I collect, use, disclose, and safeguard your information when you visit my website
            or contact me through the provided channels.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-3 text-white">{section.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 space-y-6"
        >
          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Cookies and Tracking</h2>
            <p className="text-gray-400 leading-relaxed">
              This website may use cookies and similar tracking technologies to enhance your browsing experience.
              You can control cookie settings through your browser preferences.
            </p>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Your Rights</h2>
            <p className="text-gray-400 leading-relaxed">
              You have the right to access, correct, or delete your personal information. If you wish to exercise
              these rights or have any questions about this Privacy Policy, please contact me using the information below.
            </p>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Changes to This Policy</h2>
            <p className="text-gray-400 leading-relaxed">
              I may update this Privacy Policy from time to time. Any changes will be posted on this page with
              an updated revision date.
            </p>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-12 p-8 bg-gradient-to-r from-indigo-900/30 to-purple-900/30 backdrop-blur-sm rounded-xl border border-indigo-500/50"
        >
          <div className="flex items-center space-x-4 mb-4">
            <Mail className="w-8 h-8 text-indigo-400" />
            <h2 className="text-2xl font-bold text-white">Questions?</h2>
          </div>
          <p className="text-gray-300 mb-4">
            If you have any questions about this Privacy Policy, please contact me at:
          </p>
          <a
            href="mailto:un6902090@gmail.com"
            className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
          >
            un6902090@gmail.com
          </a>
        </motion.div>
      </div>
    </div>
  );
}
