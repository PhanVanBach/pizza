import styled from "styled-components";
import { Button } from "../../ui/Button";

function UpdateOrder() {
  return (
    <FormWrapper>
      <Button>Make priority</Button>
    </FormWrapper>
  );
}

export default UpdateOrder;

/* ========== styled-components ========== */
const FormWrapper = styled.form`
  text-align: right;
  margin-top: 1.6rem;
`;
