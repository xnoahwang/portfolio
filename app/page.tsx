/** One page. Sections stay in this order. */

import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Projects } from "@/components/Projects";

export default function Page() {
  return (
    <main>
      <About />
      <Education />
      <Projects />
    </main>
  );
}
