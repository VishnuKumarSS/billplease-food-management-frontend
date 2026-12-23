import { Link } from "react-router-dom";

import Counter from "@components/Counter";
import { Button } from "@components/ui/button";

const NotFound = () => (
  <main className="flex flex-1 flex-col">
    <Counter>
      <section className="bill">
        <i className="hatch" aria-hidden="true" />
        <h1 className="pb-5">Not on the menu</h1>
        <p className="bill-rule pt-4">This page doesn't exist.</p>
        <Button asChild className="mt-5">
          <Link to="/">See the menu</Link>
        </Button>
      </section>
    </Counter>
  </main>
);

export default NotFound;
