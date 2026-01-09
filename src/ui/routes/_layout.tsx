import "../styles.css";
import { useEffect, useState } from "react";
import { trpcClient } from "../libs/trpc";
import { Link, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";

function RootLayout() {
  const [count, setCount] = useState(1);
  const [double, setDouble] = useState(0);

  useEffect(() => {
    trpcClient.customers.double.query({ value: count }).then((res) => {
      setDouble(res.double);
    });

    trpcClient.customers.test
      .mutate({ value: "Something Cool" })
      .then(console.log);
  }, [count]);

  return (
    <center>
      <Button onClick={() => setCount((prev) => prev + 1)}>{count}</Button>
      <div>{double} XXXYY</div>
      <Link to={"/post"}>Post</Link>
      <Outlet />
    </center>
  );
}

export default RootLayout;
