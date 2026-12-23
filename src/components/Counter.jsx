/** One bill in the middle of a tinted page. It prints out of a slot in the line above. */
const Counter = ({ children }) => (
  <div className="flex flex-1 flex-col bg-secondary px-5">
    <div className="mx-auto w-full max-w-xl flex-1 pb-10">
      <div className="slot" aria-hidden="true" />
      {children}
    </div>
  </div>
);

export default Counter;
