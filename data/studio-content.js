import portfolio from "./portfolio-updated.json";

export const categories = portfolio.projectCategories;
export const projects = portfolio.projects.map((project) => ({
  ...project,
  image: project.imageSrc || null,
  source: project.sourceURL || project.sourceUrl || null,
}));
export const services = portfolio.services;
export const socials = portfolio.socials.map(({ title, link }) => ({
  label: title,
  url: link,
}));
export const email = socials.find((social) => social.label === "Email")?.url?.replace(/^mailto:/, "") || "imaginedbybryan@gmail.com";
export const categoryName = (id) => categories.find((category) => category.id === id)?.name || "Web project";
export const name = portfolio.name;
export const discipline = portfolio.headerTaglineThree.charAt(0).toUpperCase() + portfolio.headerTaglineThree.slice(1);
export const heroCopy = portfolio.headerTaglineFour;
export const aboutContent = portfolio.aboutContent;
export const behanceUrl = portfolio.behanceUrl;
