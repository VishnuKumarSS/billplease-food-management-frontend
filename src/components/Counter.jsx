/** One bill in the middle of a tinted page, with the page's rules running past its edges. */
const Counter = ({ children }) => (
  <div className="flex flex-1 flex-col bg-secondary px-5">
    <div className="mx-auto w-full max-w-md flex-1 border-x py-8 md:py-10">
      {children}
    </div>
  </div>
);

export default Counter;
