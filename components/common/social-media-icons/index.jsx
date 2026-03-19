"use client"
import React, { useState, useEffect } from "react";
import "./social-media-icons.scss";
import Link from "next/link";
import { socialMediaData } from "./social-media-data";

const SocialMediaIcons = () => {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const bottomThreshold = 500; // Sayfanın altına yaklaştığında gizlenecek
      const scrolledFromBottom =
        document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY;

      if (scrolledFromBottom < bottomThreshold) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`d-none d-lg-flex social-media-links position-fixed d-flex flex-column gap-3  ${
        isHidden ? "hidden" : ""
      }`}
    >
      {socialMediaData.map(({ href, Icon, label }) => (
        <Link
          key={label}
          href={href}
          className={`${label.toLowerCase()}-link rounded-circle bg-white text-dark p-2 shadow`}
          aria-label={label}
          target="_blank"
        >
          <Icon className="icon fs-3" />
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaIcons;