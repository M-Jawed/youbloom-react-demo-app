import Main from "@/components/main/main";
import { Suspense } from "react";

export default function Home() {
  return (
    <section className="px-6">
      <Suspense>
        <Main />
      </Suspense>
    </section>
  );
}
