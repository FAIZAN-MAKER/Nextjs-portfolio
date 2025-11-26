"use client";

import { motion } from "framer-motion";
import { FileText, ArrowLeft, Scale, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TermsOfService() {
  const router = useRouter();

  const terms = [
    {
      icon: CheckCircle,
      title: "Acceptance of Terms",
      content: "By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use this website."
    },
    {
      icon: FileText,
      title: "Use License",
      content: "Permission is granted to temporarily download one copy of the materials on this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not modify, copy, or use the materials for any commercial purpose."
    },
    {
      icon: AlertTriangle,
      title: "Disclaimer",
      content: "The materials on this website are provided on an 'as is' basis. I make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights."
    },
    {
      icon: XCircle,
      title: "Limitations",
      content: "In no event shall Muhammad Faizan or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website."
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
            <Scale className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Terms of Service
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
            Welcome to Muhammad Faizan's Portfolio. These Terms of Service govern your use of this website and any
            related services provided. By using this website, you agree to comply with these terms. Please read them
            carefully before using the site.
          </p>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {terms.map((term, index) => (
            <motion.div
              key={term.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <term.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold mb-3 text-white">{term.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{term.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 space-y-6"
        >
          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Intellectual Property</h2>
            <p className="text-gray-400 leading-relaxed mb-3">
              All content on this website, including but not limited to text, graphics, logos, images, and software,
              is the property of Muhammad Faizan or its content suppliers and is protected by international copyright laws.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Project examples and case studies remain the intellectual property of their respective owners and are
              displayed here with permission for portfolio purposes only.
            </p>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">User Conduct</h2>
            <p className="text-gray-400 leading-relaxed mb-3">
              You agree not to use this website:
            </p>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <span className="text-indigo-400 mr-2">•</span>
                <span>In any way that violates any applicable laws or regulations</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-2">•</span>
                <span>To transmit any harmful code, viruses, or malicious software</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-2">•</span>
                <span>To attempt unauthorized access to any part of the website</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-400 mr-2">•</span>
                <span>For any commercial purpose without prior written consent</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Links to Third-Party Websites</h2>
            <p className="text-gray-400 leading-relaxed">
              This website may contain links to third-party websites. These links are provided for your convenience only.
              I have no control over the content of these sites and accept no responsibility for them or for any loss or
              damage that may arise from your use of them.
            </p>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Modifications to Terms</h2>
            <p className="text-gray-400 leading-relaxed">
              I reserve the right to revise these Terms of Service at any time without notice. By using this website,
              you agree to be bound by the current version of these terms. Please check this page periodically for changes.
            </p>
          </div>

          <div className="p-6 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700">
            <h2 className="text-xl font-bold mb-3 text-white">Governing Law</h2>
            <p className="text-gray-400 leading-relaxed">
              These Terms of Service are governed by and construed in accordance with the laws of Pakistan, and you
              irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-12 p-8 bg-gradient-to-r from-indigo-900/30 to-purple-900/30 backdrop-blur-sm rounded-xl border border-indigo-500/50 text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Have Questions?</h2>
          <p className="text-gray-300 mb-6">
            If you have any questions about these Terms of Service, please don't hesitate to contact me.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 font-medium"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </div>
  );
}
