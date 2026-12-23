import OrderWall from "@components/OrderWall";

const AllOrderListAdmin = () => {
  const { user_id } = JSON.parse(localStorage.getItem("userData"));

  return (
    <OrderWall
      title="All orders"
      path="/orders/admin/orders/"
      empty="There are no orders yet."
      noteFor={(order) => (order.user === user_id ? "You" : order.username)}
    />
  );
};

export default AllOrderListAdmin;
