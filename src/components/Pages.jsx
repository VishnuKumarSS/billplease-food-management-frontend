import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@components/ui/pagination";
import { Button } from "@components/ui/button";

/** Page buttons under a list. Shows nothing when everything fits on one page. */
const Pages = ({ page, pages, setPage }) => {
  if (pages < 2) return null;
  return (
    <Pagination className="justify-start px-5 py-6 md:px-8">
      <PaginationContent className="flex-wrap gap-2">
        <PaginationItem>
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
        </PaginationItem>
        {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
          <PaginationItem key={number}>
            <Button
              variant="outline"
              size="icon"
              className={number === page ? "bg-primary hover:bg-primary" : ""}
              aria-label={`Page ${number}`}
              aria-current={number === page ? "page" : undefined}
              onClick={() => setPage(number)}
            >
              {number}
            </Button>
          </PaginationItem>
        ))}
        <PaginationItem>
          <Button variant="outline" size="sm" disabled={page === pages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default Pages;
