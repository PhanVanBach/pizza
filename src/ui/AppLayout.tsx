import Header from "./Header";
import { Outlet } from "react-router-dom";
import CartOverView from "../features/cart/CartOverView";
import styled from "styled-components";

const AppLayout = () => {
  return (
    <AppLayoutWrapper>
      <Header />
      <ScrollArial>
        <MainLayout>
          <Outlet />
        </MainLayout>
      </ScrollArial>
      <CartOverView />
    </AppLayoutWrapper>
  );
};

export default AppLayout;

const AppLayoutWrapper = styled.div`
  display: grid;
  grid-template-rows: auto 1fr auto;
  height: 100vh;
`;

const MainLayout = styled.main`
  padding: 0 3.2rem;
  margin: 0 auto;
  max-width: 80rem;
`;

const ScrollArial = styled.div`
  overflow: scroll;
`;
