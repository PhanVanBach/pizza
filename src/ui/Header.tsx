import styled from "styled-components";
import Username from "../features/user/Username";
import SearchOrder from "../features/order/SearchOrder";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <HeaderWrapper>
      <Logo to="/">Fresh Out Pizza</Logo>
      <SearchOrder />
      <Username />
    </HeaderWrapper>
  );
};

export default Header;

const HeaderWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.6rem 3.2rem;
  background-color: #ff4e4b;
`;

const Logo = styled(Link)`
  text-decoration: none;
  color: #fff;
  font-size: 1.8rem;
  text-transform: uppercase;
`;
