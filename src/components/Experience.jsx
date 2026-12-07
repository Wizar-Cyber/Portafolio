import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { useLanguage } from "../i18n/LanguageContext";

const experiences = [
  {
    titleKey: "experience.accenture.title",
    organizationKey: "experience.accenture.organization",
    periodKey: "experience.accenture.period",
    descriptionKey: "experience.accenture.description",
    points: [
      "experience.accenture.point1",
      "experience.accenture.point2",
      "experience.accenture.point3",
    ],
  },
  {
    titleKey: "experience.smartflow.title",
    organizationKey: "experience.smartflow.organization",
    periodKey: "experience.smartflow.period",
    descriptionKey: "experience.smartflow.description",
    points: ["experience.smartflow.point1", "experience.smartflow.point2"],
  },
];

const SectionHeader = ({ eyebrow, title }) => (
  <motion.div variants={textVariant()}>
    <div className="mb-4 h-px w-10 bg-flow-accent" />
    <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-flow-muted">
      {eyebrow}
    </p>
    <h2 className="mt-2 font-mono text-[32px] font-semibold text-flow-text">
      {title.slice(0, -1)}
      <span className="text-flow-accent">.</span>
    </h2>
  </motion.div>
);

const Experience = () => {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeader eyebrow={t("experience.sub")} title={t("experience.title")} />
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {experiences.map((experience, index) => (
          <motion.article
            key={experience.titleKey}
            variants={fadeIn("up", "spring", index * 0.1, 0.6)}
            className="rounded-[10px] border border-flow-border bg-flow-surface p-6 transition-colors duration-150 hover:border-flow-accent/25"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-mono text-base font-semibold text-flow-text">
                  {t(experience.titleKey)}
                </h3>
                <p className="mt-1 font-body text-sm text-flow-muted">
                  {t(experience.organizationKey)}
                </p>
              </div>
              <span className="font-mono text-xs text-flow-accent">
                {t(experience.periodKey)}
              </span>
            </div>
            <p className="mt-4 font-body text-sm leading-6 text-flow-muted">
              {t(experience.descriptionKey)}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 font-body text-sm leading-6 text-flow-muted marker:text-flow-accent">
              {experience.points.map((point) => (
                <li key={point}>{t(point)}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
