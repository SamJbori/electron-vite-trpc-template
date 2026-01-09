import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./_layout";
import Home from "./_index";
import Posts from "./posts/posts";
import Post from "./posts/post";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true, // renders at "/"
        element: <Home />,
      },
      {
        path: "post",
        children: [
          {
            index: true,
            element: <Posts />,
          },
          {
            path: ":postId",
            element: <Post />,
          },
        ],
      },
    ],
  },
]);
