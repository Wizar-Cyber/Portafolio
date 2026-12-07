import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { textVariant } from "../utils/motion";
import { useLanguage } from "../i18n/LanguageContext";

const dataTechnologies = [
  "Python",
  "SQL",
  "Spark SQL",
  "Apache Airflow (MWAA)",
  "AWS S3",
  "AWS Glue",
  "Amazon Athena",
  "Lake Formation",
  "PostgreSQL",
  "Power BI",
];

const SectionHeader = ({ eyebrow, title }) => (
  <motion.div variants={textVariant()} className="text-center">
    <div className="mx-auto mb-4 h-px w-10 bg-flow-accent" />
    <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-flow-muted">
      {eyebrow}
    </p>
    <h2 className="mt-2 font-mono text-[32px] font-semibold text-flow-text">
      {title.slice(0, -1)}
      <span className="text-flow-accent">.</span>
    </h2>
  </motion.div>
);

const Tech = () => {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeader eyebrow={t("tech.sub")} title={t("tech.title")} />
      <div className="mx-auto mt-10 max-w-5xl">
        <p className="mb-4 font-mono text-sm font-medium text-flow-text">
          {t("tech.dataEngineeringLabel")}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {dataTechnologies.map((technology, index) => (
            <motion.span
              key={technology}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.025 }}
              className="rounded-md border border-flow-accent/25 bg-flow-accent/5 px-3 py-2 font-mono text-xs text-flow-accent"
            >
              {technology}
            </motion.span>
          ))}
        </div>
        <p className="mb-4 mt-8 font-mono text-sm font-medium text-flow-muted">
          {t("tech.supportingLabel")}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {technologies.map((technology, index) => (
            <motion.div
              key={technology.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="group flex cursor-default items-center gap-2 rounded-md border border-flow-border bg-flow-surface px-[14px] py-2 transition-colors duration-150 hover:border-flow-accent/50"
            >
              <img
                src={technology.icon}
                alt=""
                aria-hidden="true"
                width="18"
                height="18"
                className="h-[18px] w-[18px] object-contain"
                loading="lazy"
              />
              <span className="font-mono text-[13px] text-flow-muted transition-colors group-hover:text-flow-text">
                {technology.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
