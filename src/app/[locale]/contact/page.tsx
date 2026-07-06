import { useTranslations } from "next-intl";
import InquiryForm from "@/components/InquiryForm";
import ContactInfo from "@/components/ContactInfo";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-14">
        <h1 className="text-3xl font-bold text-gray-900">{t("title")}</h1>
        <p className="mt-3 text-gray-600">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Form */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">{t("form_title")}</h2>
          <InquiryForm />
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">{t("info_title")}</h2>
          <ContactInfo />
        </div>
      </div>
    </div>
  );
}
