// import { useTranslation } from "react-i18next";
// import { featuresSectionData } from "src/Data/staticData";
// import { camelCase } from "src/Functions/formatting";
// import Feature from "../../Shared/MiniComponents/Feature/Feature";
// import s from "./FeaturedSectionFeatures.module.scss";

// const FeaturedSectionFeatures = () => {
//   const featureSection = "aboutPage.featuresSectionData";
//   const { t } = useTranslation();

//   return (
//     <div className={s.features}>
//       {featuresSectionData?.map(({ iconImg, iconAlt, id }) => {
//         const featuresTransData = `${featureSection}.${camelCase(iconAlt)}`;

//         return (
//           <Feature
//             iconImg={iconImg}
//             iconAlt={t(`${featuresTransData}.iconAlt`)}
//             title={t(`${featuresTransData}.title`)}
//             description={t(`${featuresTransData}.description`)}
//             key={id}
//             loading="lazy"
//           />
//         );
//       })}
//     </div>
//   );
// };
// export default FeaturedSectionFeatures;




import React from "react";
import { useTranslation } from "react-i18next";
import { featuresSectionData } from "src/Data/staticData";
import { camelCase } from "src/Functions/formatting";
import Feature from "../../Shared/MiniComponents/Feature/Feature";
import s from "./FeaturedSectionFeatures.module.scss";

const FeaturedSectionFeatures = () => {
  const featuresSection = "aboutPage.featuresSectionData";
  const missionSection = "aboutPage.mission"; // translation path for mission title & desc
  const { t } = useTranslation();

  return (
    <section className={s.featuredSection} aria-labelledby="about-mission-heading">
      <div className={s.wrapper}>
        {/* small badge */}
        <div className={s.missionBadge} aria-hidden="true">
          {t(`${missionSection}.badge`, "OUR MISSION")}
        </div>

        {/* title + paragraph */}
        <div className={s.missionText}>
          <h2 id="about-mission-heading" className={s.missionTitle}>
            {t(`${missionSection}.title`, "Bringing Purity to Your Kitchen")}
          </h2>
          <p className={s.missionDescription}>
            {t(
              `${missionSection}.description`,
              "Our mission is to share the authentic taste and aroma of Kishtwar saffron with the world. We are committed to sustainable farming practices, supporting local farmers, and delivering the highest quality saffron directly from our fields to your table."
            )}
          </p>
        </div>
      </div>

      {/* features row (cards) */}
      <div className={s.features}>
        {featuresSectionData?.map(({ iconImg, iconAlt, id }) => {
          const featuresTransData = `${featuresSection}.${camelCase(iconAlt)}`;

          return (
            <Feature
              iconImg={iconImg}
              iconAlt={t(`${featuresTransData}.iconAlt`)}
              title={t(`${featuresTransData}.title`)}
              description={t(`${featuresTransData}.description`)}
              key={id}
              loading="lazy"
            />
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedSectionFeatures;
