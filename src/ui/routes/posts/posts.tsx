import { Link } from "react-router-dom";

export default function Posts() {
  return (
    <div>
      <Link to={"/"}>Root</Link>
      <h1 className="text-3xl">Post</h1>
      <Link to={"/post/45466"}>554454</Link>
    </div>
  );
}
