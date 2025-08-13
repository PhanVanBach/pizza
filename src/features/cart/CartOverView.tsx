import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styled from "styled-components";
import type { RootState } from "../../store/store";
import { formatCurrency } from "../../utils/helpers";

const CartOverView = () => {
  const quantityPizza = useSelector(
    (state: RootState) => state.cart.cart
  ).reduce((acc, item) => acc + item.quantity, 0);

  const quantityPrice = useSelector(
    (state: RootState) => state.cart.cart
  ).reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <Wrapper>
      <CartOverViewLeft>
        <p>{quantityPizza} pizza</p>
        <p>{formatCurrency(quantityPrice)}</p>
      </CartOverViewLeft>
      <OpenCart to="/cart">Open cart &rarr;</OpenCart>
    </Wrapper>
  );
};

export default CartOverView;

const Wrapper = styled.div`
  background-color: #292524;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #e7e5e4;
  padding: 1.6rem 3.2rem;
  font-size: 1.6rem;
`;

const CartOverViewLeft = styled.span`
  display: flex;
  justify-content: space-between;
  text-transform: uppercase;
  font-weight: 500;
  gap: 3.2rem;
`;

const OpenCart = styled(Link)`
  text-decoration: none;
  color: inherit;
  text-transform: uppercase;
  font-weight: 500;
`;
