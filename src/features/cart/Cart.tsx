import styled from "styled-components";
import EmptyCart from "./EmptyCart";
import { Button } from "../../ui/Button";
import CartItem from "./CartItem";
import LinkButton from "../../ui/LinkButton";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { clearCart } from "../../store/slices/cartSlice";

function Cart() {
  const username = useSelector((state: RootState) => state.user.username);
  const cart = useSelector((state: RootState) => state.cart.cart);
  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <CartWrapper>
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <Title>Your cart, {username}</Title>

      <List>
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </List>

      <Actions>
        <Button to="/order/new">Order pizzas</Button>

        <Button variant="secondary" onClick={() => dispatch(clearCart())}>
          Clear cart
        </Button>
      </Actions>
    </CartWrapper>
  );
}

export default Cart;

/* ===================== styled-components ===================== */

const CartWrapper = styled.div`
  padding: 0.75rem 1rem; /* px-4 py-3 => 12px top/bottom, 16px left/right */
  padding: 0.75rem 1rem;
`;

const Title = styled.h2`
  margin-top: 2.8rem; /* mt-7 => 28px */
  font-size: 2rem; /* text-xl => 20px */
  font-weight: 600; /* font-semibold */
`;

const List = styled.ul`
  margin-top: 0.75rem; /* mt-3 => 12px */
  list-style: none;
  padding: 0;
  margin-bottom: 0;
  border-bottom: 0.1rem solid #e7e5e4; /* border-b (stone-200) */

  /* divide-y divide-stone-200 */
  & > li + li {
    border-top: 0.1rem solid #e7e5e4;
  }
`;

const Actions = styled.div`
  margin-top: 1.6rem; /* mt-6 => 16px */
  display: flex;
  gap: 0.8rem; /* space-x-2 => 8px */
`;
