import "./practice.css";
import "./study-controls.css";
import "./ui-kit.css";
import "./faq.css";
import "./navigation.js";
import { mountAppearance } from "./appearance.js";
import { mountInstallInstructions } from "./install-instructions.js";
import { mountSectionLinks } from "./section-links.js";
import { mountSupport } from "./study-controls.js";

mountAppearance(document.querySelector("header"), document.getElementById("themeButton"));
mountSupport();
mountSectionLinks(document.querySelectorAll(".faq-topics a"));
mountInstallInstructions(document.querySelector("[data-install-instructions]"));
