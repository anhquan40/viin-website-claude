import { Person } from "@/types";

export const people: Person[] = [
  {
    id: "person-linh-nguyen",
    slug: "linh-nguyen",
    name: "Linh Nguyen",
    role: "Executive Director, VIIN",
    bio: "Linh leads VIIN's strategy and ecosystem partnerships. She previously spent eight years structuring blended finance deals across Southeast Asia for a global development finance institution.",
    photo: "",
    linkedin: "https://www.linkedin.com/",
  },
  {
    id: "person-minh-tran",
    slug: "minh-tran",
    name: "Minh Tran",
    role: "Board Chair, VIIN",
    organizationId: "org-bamboo-bridge",
    bio: "Minh is Managing Partner at Bamboo Bridge Capital and has been active in Vietnam's venture ecosystem for over 15 years.",
    photo: "",
  },
  {
    id: "person-anh-pham",
    slug: "anh-pham",
    name: "Anh Pham",
    role: "Head of Ecosystem Programs, VIIN",
    bio: "Anh designs and runs VIIN's Communities of Practice and investor-readiness programs for member enterprises.",
    photo: "",
  },
  {
    id: "person-huy-le",
    slug: "huy-le",
    name: "Huy Le",
    role: "Research & Knowledge Lead, VIIN",
    bio: "Huy leads VIIN's knowledge publications, including the annual State of Impact Investing in Vietnam report.",
    photo: "",
  },
  {
    id: "person-mai-vu",
    slug: "mai-vu",
    name: "Mai Vu",
    role: "Board Member, VIIN",
    organizationId: "org-rang-dong",
    bio: "Mai is Program Director at Rang Dong Foundation, focused on community health and education initiatives.",
    photo: "",
  },
  {
    id: "person-duc-hoang",
    slug: "duc-hoang",
    name: "Duc Hoang",
    role: "Board Member, VIIN",
    organizationId: "org-national-innovation-agency",
    bio: "Duc represents the public sector perspective on VIIN's board, coordinating innovation policy engagement.",
    photo: "",
  },
  {
    id: "person-thao-dang",
    slug: "thao-dang",
    name: "Thao Dang",
    role: "Founder & CEO",
    organizationId: "org-mekong-agritech",
    bio: "Thao founded Mekong AgriTech after a decade working on climate resilience programs in the Mekong Delta.",
    photo: "",
  },
];

export function getPersonBySlug(slug: string): Person | undefined {
  return people.find((p) => p.slug === slug);
}
