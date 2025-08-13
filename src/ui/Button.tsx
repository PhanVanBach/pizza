import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

const baseStyles = css`
  height: auto;
  align-self: center;
  font-weight: 600;
  text-transform: uppercase;
  border-radius: 9999px;
  border: none;
  transition: all 0.3s ease;

  &:disabled {
    opacity: 0.6;
  }
`;

const variants = {
  primary: css`
    background-color: #dc2624;
    color: #fff;
    &:hover {
      background-color: #f12c29;
    }
  `,
  secondary: css`
    background: transparent;
    border: 2px solid #d6d3d1;
    color: #a8a29e;
    &:hover {
      background-color: #d6d3d1;
      color: #292524;
    }
  `,
};

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.8rem 1.6rem;
  `,
  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
  `,
  round: css`
    font-size: 1.4rem;
    padding: 0.4rem 1rem;
  `,
};

type ButtonProps = {
  children: React.ReactNode;
  to?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  disabled?: boolean;
  onClick?: () => void;
};

const StyledButton = styled.button<ButtonProps>`
  ${baseStyles};
  ${({ variant = "primary" }) => variants[variant]};
  ${({ size = "medium" }) => sizes[size]};
`;

const StyledLink = styled(Link)<ButtonProps>`
  text-decoration: none;
  ${baseStyles};
  ${({ variant = "primary" }) => variants[variant]};
  ${({ size = "medium" }) => sizes[size]};
`;

export function Button({ children, to, ...props }: ButtonProps) {
  if (to) {
    return (
      <StyledLink to={to} {...props}>
        {children}
      </StyledLink>
    );
  }
  return <StyledButton {...props}>{children}</StyledButton>;
}
