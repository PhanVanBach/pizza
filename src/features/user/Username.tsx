import { useSelector } from "react-redux";
import styled from "styled-components";
import type { RootState } from "../../store/store";

const Username = () => {
  const username = useSelector((state: RootState) => state.user.username);

  if (!username) return null;

  return <NameWrapper>{username}</NameWrapper>;
};

export default Username;

const NameWrapper = styled.div`
  color: #fff;
  font-size: 1.8rem;
`;
