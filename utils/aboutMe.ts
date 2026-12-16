export type HobbyIcon = "football" | "running" | "cat" | "coffee";

export const hobbies: {
  icon: HobbyIcon;
  title: string;
  description: string;
  color: string;
  tilt: string;
}[] = [
  {
    icon: "football",
    title: "Football",
    description: "I play, and I bleed red for Hapoel Tel Aviv.",
    color: "bg-blush",
    tilt: "-rotate-1",
  },
  {
    icon: "running",
    title: "Running & CrossFit",
    description:
      "Came back from ACL and meniscus surgery stronger. Now chasing a faster 10K.",
    color: "bg-mint",
    tilt: "rotate-1",
  },
  {
    icon: "cat",
    title: "Cat parent × 2",
    description:
      "One senior QA cat and one kitten in training. Keyboard warming included.",
    color: "bg-lilac",
    tilt: "-rotate-[0.5deg]",
  },
  {
    icon: "coffee",
    title: "Coffee-powered",
    description:
      "8 AM cappuccino, every day, for 5 years. It wants a cut of my salary.",
    color: "bg-butter",
    tilt: "rotate-[1.2deg]",
  },
];
