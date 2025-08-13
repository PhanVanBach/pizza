import styled from "styled-components";
import LinkButton from "../../ui/LinkButton";

function EmptyCart() {
  return (
    <EmptyCartWrapper>
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <Description>
        Your cart is still empty. Start adding some pizzas :)
      </Description>
    </EmptyCartWrapper>
  );
}

export default EmptyCart;

const EmptyCartWrapper = styled.div``;

const Description = styled.p`
  font-weight: 600;
`;
