
import type { Route } from "./+types/home";
import DazzlingDivaNavbar from "~/Components/Navbar";
import HeroSlider from "~/Components/Hero";
import CategorySection from "~/Components/Category";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <>
  <DazzlingDivaNavbar />
  <HeroSlider />
  <CategorySection />
  </>;
}
