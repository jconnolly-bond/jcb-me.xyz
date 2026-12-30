import Projects from "@/app/markdown/projects.md";
import { markdownClasses } from "@/app/markdown/styling";

const Page = () => (
  <div className="flex justify-center">
    <div className={markdownClasses}>
      <Projects />
    </div>
  </div>
);


export default Page;