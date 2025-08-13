import { formatCurrency } from "../../utils/helpers";
import styled from "styled-components";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";
import { getCurrentQuantity } from "../../store/slices/cartSlice";
import { useSelector } from "react-redux";

type ItemProps = {
  item: {
    pizzaId: number;
    name: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  };
};

function CartItem({ item }: ItemProps) {
  const { pizzaId, name, quantity, totalPrice } = item;

  const currentQuantity = useSelector(getCurrentQuantity(pizzaId));

  return (
    <Item>
      <Title>
        {quantity}&times; {name}
      </Title>

      <RightRow>
        <Price>{formatCurrency(totalPrice)}</Price>

        <UpdateItemQuantity
          pizzaId={pizzaId}
          currentQuantity={currentQuantity}
        />
        <DeleteItem pizzaId={pizzaId} />
      </RightRow>
    </Item>
  );
}

export default CartItem;

/* ===================== styled-components ===================== */

const Item = styled.li`
  padding: 1.2rem 0;

  @media (min-width: 640px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`;

const Title = styled.p`
  margin-bottom: 0.4rem;

  @media (min-width: 640px) {
    margin-bottom: 0;
  }
`;

const RightRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (min-width: 640px) {
    gap: 2.4rem;
    justify-content: initial;
  }
`;

const Price = styled.p`
  font-size: 1.4rem;
  font-weight: 700;
`;
