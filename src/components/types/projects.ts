export type Project = {
    title: string;
    description: string;
    // Live site, when the project is deployed.
    url?: string;
    sourceUrl: string;
    // icon is a logo path; tags without a logo show the name only.
    tag: { name: string; icon?: string }[];
    category: string;
};
