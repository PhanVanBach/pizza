import { useDispatch } from "react-redux";
import { Button } from "../../ui/Button";
import { deleteItem } from "../../store/slices/cartSlice";

type DeleteItemProps = {
  pizzaId: number;
};

const DeleteItem = ({ pizzaId }: DeleteItemProps) => {
  const dispatch = useDispatch();
  return (
    <Button size="small" onClick={() => dispatch(deleteItem(pizzaId))}>
      Delete
    </Button>
  );
};

export default DeleteItem;
