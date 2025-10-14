import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export function TreatySection() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  return (
    <section className="bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img
              src="/images/hd-united-nations-logo-transparent-background-701751694705906o0hqmhjbsa.png"
              alt="United Nations Logo"
              className="h-32 md:h-40 w-auto opacity-90"
              loading="lazy"
            />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            {t("treaty.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            {t("treaty.subtitle")}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className={"prose max-w-none " + (isRTL ? "text-right" : "")}
          >
            <h3 className="text-2xl font-bold mt-8 mb-4">
              {t("treaty.objectives.title")}
            </h3>
            <p className="text-green-700 mb-4">
              {t("treaty.objectives.imminent.paragraphs")}
            </p>
            <ul className={"space-y-2 " + (isRTL ? "flex-row-reverse" : "")}>
              {(t("treaty.objectives.list", { returnObjects: true }) as string[]).map((objective, index) => (
                <li
                  key={index}
                  className={"flex items-start gap-3 " + (isRTL ? "flex-row-reverse" : "")}
                >
                  <span className="inline-block w-6 h-6 bg-green-500 rounded-full text-white text-center leading-6 flex-shrink-0">
                    {index + 1}
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <h3 className="text-xl font-bold text-green-800 mb-4">
                {t("treaty.objectives.imminent.title")}
              </h3>
              <div className="text-green-700 mb-4 whitespace-pre-line">
                {t("treaty.objectives.imminent.paragraphs")}
              </div>
              <p className="font-medium text-green-800">
                {t("treaty.objectives.imminent.callToAction")}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={"space-y-6 " + (isRTL ? "text-right" : "")}
          >
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4">
                {t("treaty.sources.title")}
              </h3>
              <div className="space-y-4">
                <a
                  href="https://corporateaccountability.org/wp-content/uploads/2023/11/Black-Box-report-formatted_Plastics-section_2023.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={
                      "flex items-center justify-between " +
                      (isRTL ? "flex-row-reverse" : "")
                    }
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        "The Problematic Promises on Plastic" — Corporate Accountability
                      </h4>
                      <p className="text-sm text-gray-500">
                        PDF report on plastic pollution and corporate responsibility
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.sei.org/features/20-companies-responsible-for-most-single-use-plastic-waste/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={
                      "flex items-center justify-between " +
                      (isRTL ? "flex-row-reverse" : "")
                    }
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        "20 companies responsible for most single-use plastic waste" — SEI / Minderoo / Plastic Waste Makers Index
                      </h4>
                      <p className="text-sm text-gray-500">
                        Research on corporate contributions to plastic waste
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.asyousow.org/reports/2024-plastic-promises-scorecard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={
                      "flex items-center justify-between " +
                      (isRTL ? "flex-row-reverse" : "")
                    }
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        "2024 Plastic Promises Scorecard" — As You Sow
                      </h4>
                      <p className="text-sm text-gray-500">
                        Assessment of corporate plastic reduction commitments
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.plasticstreaty.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={
                      "flex items-center justify-between " +
                      (isRTL ? "flex-row-reverse" : "")
                    }
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        "Civil Society & Rights-Holders Coalition for a Plastics Treaty"
                      </h4>
                      <p className="text-sm text-gray-500">
                        Coalition advocating for an ambitious global plastics treaty
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
                <a
                  href="https://www.worldwildlife.org/pages/global-plastics-treaty"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={
                      "flex items-center justify-between " +
                      (isRTL ? "flex-row-reverse" : "")
                    }
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">
                        "Global Plastics Treaty | WWF"
                      </h4>
                      <p className="text-sm text-gray-500">
                        WWF's synopsis and advocacy page for the Global Plastics Treaty
                      </p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-gray-400" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <p className="text-xl italic text-gray-900 mb-4">
            {t("treaty.quote.text")}
          </p>
          <cite className="block text-gray-600">
            {t("treaty.quote.author")}
          </cite>
        </motion.blockquote>
      </div>
    </section>
  );
}
