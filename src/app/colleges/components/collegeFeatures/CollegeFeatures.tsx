import Image from "next/image";
import varifiedIcon from "../../../../../public/icons/varified.svg";
import styles from "../collegeListing/CollegeListing.module.scss";

interface CollegeFeaturesTypes {
  title: string;
  features: string[];
  icons: string[];
  featureType: "admitquest" | "portals" | "college";
}

export const CollegeFeatures = ({
  title,
  features,
  icons,
  featureType,
}: CollegeFeaturesTypes) => {
  if (features.length === 0) return null;

  return (
    <div className={styles?.collegeFeatureDiv || "collegeFeatureDiv"}>
      <p>
        <Image
          alt="Verified"
          src={varifiedIcon}
          width={12}
          height={12}
          priority
        />
        {title}
      </p>

      <div className={`${styles?.featureTypesDiv || "featureTypesDiv"} ${styles?.[featureType] || featureType}`}>
        {features.map((feature, index) => (
          <span key={index}>
            <Image
              alt="logo"
              src={`/icons/features/${featureType}/${
                [
                  "ac_hostels",
                  "best_labs",
                  "faculties",
                  "scholarships",
                  "world_class_library",
                ].includes(icons[index])
                  ? icons[index]
                  : "default"
              }.svg`}
              width={12}
              height={12}
              priority
            />
            {feature}
          </span>
        ))}
      </div>
    </div>
  );
};