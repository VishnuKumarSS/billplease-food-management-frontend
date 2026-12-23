/** The page's title on a ruled line, with room for a button on the right. */
const PageTitle = ({ children, action }) => (
  <div className="flex min-h-[68px] items-center justify-between gap-4 border-b px-5 py-3 md:px-8">
    <h1>{children}</h1>
    {action}
  </div>
);

export default PageTitle;
