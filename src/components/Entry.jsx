import Brand from "./Brand";

/** The pages before you're signed in: the name rises from behind a bill, and the form is printed on it. */
const Entry = ({ title, onSubmit, children, below }) => (
  <main className="flex min-h-screen flex-col overflow-x-clip px-5">
    <div className="mx-auto w-full max-w-md flex-1 border-x pt-[clamp(40px,30vh-130px,160px)]">
      <Brand rising />
      <div className="relative">
        <i className="absolute left-1/2 top-0 w-screen -translate-x-1/2 border-t" aria-hidden="true" />
        <form onSubmit={onSubmit} className="bill grid gap-5 !px-7 !pb-11 !pt-7">
          <i className="hatch" aria-hidden="true" />
          <h1 className="mb-1">{title}</h1>
          {children}
        </form>
      </div>
      <div className="grid gap-1.5 px-7 py-6 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4">{below}</div>
    </div>
  </main>
);

export default Entry;
