export type Team = "Engineering" | "AI and data" | "Sales" | "Security";

export type Job = { title: string; team: Team; city: "Dubai" | "Riyadh"; type: string; href?: string };

export const teams: Team[] = ["Engineering", "AI and data", "Sales", "Security"];

/** Empty until GulfNext publishes a real opening. */
export const jobs: Job[] = [];
