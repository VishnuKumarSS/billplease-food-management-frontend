import { Link } from "react-router-dom";

import Counter from "@components/Counter";
import Dish from "@components/Dish";
import { Button } from "@components/ui/button";

const NotFound = () => (
  <main className="flex flex-1 flex-col">
    <Counter>
      <section className="bill">
        <i className="hatch" aria-hidden="true" />
        <h1 className="pb-5">Not on the menu</h1>
        <div className="bill-rule flex items-center gap-4 pt-5">
          <Dish className="w-16" />
          <p>This page doesn't exist.</p>
        </div>
        <Button asChild className="mt-5">
          <Link to="/">See the menu</Link>
        </Button>
      </section>
    </Counter>
  </main>
);

export default NotFound;
