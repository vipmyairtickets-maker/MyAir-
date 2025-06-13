import FAQItem from "@/components/faq-Item";
import SupportForm from "@/components/forms/support-form";
import { Clock, Mail } from "lucide-react";

const SupportPage = () => {
  const faqs = [
    {
      question: "How do I cancel my booking?",
      answer:
        "You can cancel your booking by logging into your account and navigating to 'My Bookings'. Click on the booking you want to cancel and follow the cancellation process. Please note that cancellation fees may apply depending on the airline's policy.",
    },
    {
      question: "When will I receive my refund?",
      answer:
        "Refund processing times vary by airline and payment method. Typically, refunds are processed within 7-14 business days for credit cards and up to 20 business days for other payment methods. You'll receive an email confirmation once the refund has been processed.",
    },
    {
      question: "Can I change my flight dates?",
      answer:
        "Flight date changes depend on the fare type you purchased and the airline's policy. Most airlines allow changes for a fee. You can check if your booking is eligible for changes in your account under 'My Bookings' or contact the airline directly.",
    },
    {
      question: "What is your baggage policy?",
      answer:
        "Baggage policies vary by airline. When you book through Skyscanner, you'll see the baggage allowance included with your fare. Additional baggage can usually be purchased during booking or directly with the airline.",
    },
    {
      question: "How do I check in for my flight?",
      answer:
        "Online check-in is typically available 24-48 hours before departure, depending on the airline. You can check in directly on the airline's website or mobile app using your booking reference. Some airlines also offer check-in through Skyscanner.",
    },
  ];

  return (
    <div className="container max-w-7xl mx-auto px-4">
      {/* Header */}
      <section className="py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          How can we help you?
        </h1>
        <p className="text-lg md:text-xl text-gray-700">
          Find answers to your questions or get in touch with our support team
        </p>
      </section>

      {/* FAQ Section */}
      <section className="mb-16">
        <div className="border border-gray-300 rounded-2xl p-6 shadow-sm bg-white">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-sm">
              Quick answers to common questions
            </p>
          </div>
          <div className="space-y-3 mt-6">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Support Form + Get in Touch */}
      <section className="grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-8 mb-16">
        {/* Support Form */}
        <div className="border border-gray-300 rounded-2xl p-6 shadow-sm bg-white">
          <SupportForm />
        </div>

        {/* Get in Touch */}
        <div className="border border-gray-300 rounded-2xl p-6 shadow-sm bg-white ">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Get in Touch
            </h2>
            <p className="text-gray-600 text-sm">
              Choose how you'd like to contact us
            </p>
          </div>

          <div className="space-y-4 mt-6">
            {/* Email Support */}
            <div className="p-5 border border-gray-300 rounded-xl bg-gray-50 text-center">
              <div className="flex justify-center items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-lg font-medium text-gray-800">
                  Email Support
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Send us a detailed message
              </p>
              <div className="flex justify-center items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4" />
                <p>Response within 24 hours</p>
              </div>
              <div className="text-sm bg-white px-4 py-2 rounded-lg border w-fit mx-auto text-blue-700 font-medium shadow-sm">
                myair.support@gmail.com
              </div>
            </div>

            {/* Phone Support */}
            <div className="p-5 border border-gray-300 rounded-xl bg-gray-50 text-center">
              <div className="flex justify-center items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="text-lg font-medium text-gray-800">
                  Phone Support
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Speak directly with our team
              </p>
              <div className="flex justify-center items-center gap-2 text-sm text-gray-500 mb-4">
                <Clock className="w-4 h-4" />
                <p>Mon-Fri, 9AM–6PM</p>
              </div>
              <div className="text-sm bg-white px-4 py-2 rounded-lg border w-fit mx-auto text-blue-700 font-medium shadow-sm">
                +XXXXXXXXXX
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SupportPage;
