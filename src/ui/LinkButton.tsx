import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

type LinkButtonProps = {
  children: React.ReactNode;
  to: string;
};

const StyledButton = styled.button`
  font-size: 1.4rem;
  color: #3b82f6;
  background: none;
  border: none;
  padding: 0;

  &:hover {
    color: #2563eb;
    text-decoration: underline;
  }
`;

const StyledLink = styled(Link)`
  font-size: 1.4rem;
  color: #3b82f6;
  text-decoration: none;

  &:hover {
    color: #2563eb;
    text-decoration: underline;
  }
`;

function LinkButton({ children, to }: LinkButtonProps) {
  const navigate = useNavigate();

  if (to === "-1") {
    return <StyledButton onClick={() => navigate(-1)}>{children}</StyledButton>;
  }

  return <StyledLink to={to}>{children}</StyledLink>;
}

export default LinkButton;
