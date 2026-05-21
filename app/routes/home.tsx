import About from "~/component/about";
import type { Route } from "./+types/home";
import Service from "~/component/Service";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <>
  <About/>
  <Service/>
  </>
  ;
}
