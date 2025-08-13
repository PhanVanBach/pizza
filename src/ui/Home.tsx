import styled from "styled-components";
import CreateUser from "../features/user/CreateUser";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Button } from "./Button";
// import Button from "./Button";

function Home() {
  const username = useSelector((state: RootState) => state.user.username);
  return (
    <HomeWrapper>
      <Title>
        The best pizza.
        <br />
        <Description>Straight out of the oven, straight to you.</Description>
      </Title>

      {!username ? (
        <CreateUser />
      ) : (
        <Button to="/menu">Continue ordering, {username}</Button>
      )}
    </HomeWrapper>
  );
}

export default Home;

const HomeWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 8rem;
  text-align: center;
  gap: 2rem;
`;

const Title = styled.h1`
  color: #dc2624;
`;

const Description = styled.span`
  color: #57534e;
`;
