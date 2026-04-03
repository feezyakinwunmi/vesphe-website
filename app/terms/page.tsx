export default function TermsAndConditions() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen py-30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl font-bold mb-10">Terms & Conditions</h1>
        
        <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-8 text-[15px]">
          <p>Last updated: April 03, 2026</p>

          <h2 className="text-2xl font-semibold text-white">1. Acceptance of Terms</h2>
          <p>By using Vesphe, you agree to these Terms and Conditions.</p>

          <h2 className="text-2xl font-semibold text-white">2. User Accounts</h2>
          <p>You are responsible for maintaining the confidentiality of your account and password.</p>

          <h2 className="text-2xl font-semibold text-white">3. Orders and Delivery</h2>
          <p>All orders are subject to availability. Delivery times are estimates and may vary due to traffic or other conditions.</p>

          <h2 className="text-2xl font-semibold text-white">4. Payments</h2>
          <p>Payments are processed securely. Refunds are issued according to our Refund Policy.</p>

          <h2 className="text-2xl font-semibold text-white">5. Limitation of Liability</h2>
          <p>Vesphe is not liable for any indirect, incidental, or consequential damages arising from use of our service.</p>

          <p className="pt-10 text-sm text-gray-500 border-t border-white/10">
            These terms may be updated from time to time. Continued use of the platform constitutes acceptance of any changes.
          </p>
        </div>
      </div>
    </div>
  );
}