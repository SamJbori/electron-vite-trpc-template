import { useParams } from "react-router";

export default function Post() {
  const { postId } = useParams();

  return (
    <div>
      <h1>PostXXXXX {postId}</h1>
    </div>
  );
}
