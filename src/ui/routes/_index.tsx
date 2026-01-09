import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <Link to={"/"}>Root</Link>
      <h1 className="text-3xl">Home</h1>
    </div>
  );
}
