import Link from "next/link";

const Home = () => (
  <div className="flex flex-col max-w-screen pt-[20vh] items-center prose prose-standard">
    <h1>jcb-me.xyz</h1>
    <li>
      <Link className="text-foreground text-xl" href="/cv">cv</Link>
    </li>
  </div>
);

export default Home;