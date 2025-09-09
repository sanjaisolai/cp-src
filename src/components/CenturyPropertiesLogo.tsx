import React from "react";

export type CenturyPropertiesLogoProps = {
  width?: number | string;
  height?: number | string;
  className?: string;
  alt?: string;
};

const CenturyPropertiesLogo: React.FC<CenturyPropertiesLogoProps> = ({
  width = 200,
  height = 60,
  className = "",
  alt = "Century Properties Group Logo",
  ...props
}) => (
  <img
    src="https://www.century-properties.com/wp-content/uploads/2019/07/CPG-logowhite-tagline.svg"
    width={width}
    height={height}
    alt={alt}
    role="img"
    aria-label={alt}
    className={`block object-contain ${className}`}
    tabIndex={0}
    {...props}
  />
);

export default CenturyPropertiesLogo; 