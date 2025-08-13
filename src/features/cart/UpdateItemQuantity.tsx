import styled from "styled-components";
import { Button } from "../../ui/Button";
import { useDispatch } from "react-redux";
import {
  decreaseItemQuantity,
  increaseItemQuantity,
} from "../../store/slices/cartSlice";

type Props = {
  pizzaId: number;
  currentQuantity: number;
};

function UpdateItemQuantity({ currentQuantity, pizzaId }: Props) {
  const dispatch = useDispatch();

  return (
    <Wrapper>
      <Button
        size="round"
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
      >
        -
      </Button>

      <Count>{currentQuantity}</Count>

      <Button
        size="round"
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
      >
        +
      </Button>
    </Wrapper>
  );
}

export default UpdateItemQuantity;

/* ================= styled-components ================ */

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem; /* gap-2 */

  @media (min-width: 768px) {
    gap: 1.2rem; /* md:gap-3 */
  }
`;

const Count = styled.span`
  font-size: 1.4rem; /* text-sm = 14px */
  font-weight: 500; /* font-medium */
`;
