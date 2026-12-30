import Projects from "@/app/markdown/projects.md";

const Page = () => (
  <div className="flex justify-center">
    <div
      className={`
        max-w-300
        w-screen
        p-6
        prose
        prose-standard
        prose-headings:mt-3
        prose-headings:mb-2
        prose-headings:font-semibold
        prose-h1:text-3xl
        prose-h1:border-b
        prose-h1:pb-3
        prose-h1:border-b-secondary
        prose-h2:text-2xl
        prose-h2:border-b
        prose-h2:pb-0
        prose-h2:border-b-secondary
        prose-h2:w-fit
        prose-h3:text-xl
        prose-h4:text-xl
        prose-h5:text-lg
        prose-h6:text-lg
        prose-strong:font-bold
        prose-p:m-0
        prose-ul:m-0
        prose-li:m-0
    `}
    >
      <Projects />
    </div>
  </div>
);


export default Page;