import styled from "styled-components";

type OrderItemData = {
  quantity: number;
  name: string;
  totalPrice: number;
};

type OrderItemProps = {
  item: OrderItemData;
  isLoadingIngredients: boolean;
  ingredients: string[];
};

function OrderItem({
  item,
  isLoadingIngredients,
  ingredients,
}: OrderItemProps) {
  const { quantity, name, totalPrice } = item;

  return (
    <Item>
      <Row>
        <p>
          <strong>{quantity}×</strong> {name}
        </p>
        <Price>${totalPrice}</Price>
      </Row>
      <Ingredients>
        {isLoadingIngredients ? "Loading..." : ingredients.join(", ")}
      </Ingredients>
    </Item>
  );
}

export default OrderItem;

/* ===== styled ===== */
const Item = styled.li`
  padding: 1.2rem 0;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1.6rem;
  font-size: 1.4rem;
`;

const Price = styled.p`
  font-weight: 700;
`;

const Ingredients = styled.p`
  font-size: 1.2rem;
  font-style: italic;
  color: #78716c;
  margin-top: 0.4rem;
  text-transform: capitalize;
`;
