import CV from "@/app/markdown/cv.md";
import { markdownClasses } from "@/app/markdown/styling";

const Page = () => (
  <div className="flex justify-center">
    <div className={markdownClasses}>
      <CV />
    </div>
  </div>
);


export default Page;