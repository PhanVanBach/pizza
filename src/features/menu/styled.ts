import styled from "styled-components";

export const Menu = styled.ul``;

export const MenuItemWrapper = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  border-bottom: 1px solid rgba(87, 83, 78, 0.1);
  padding: 0.8rem 0;
`;

export const MenuItemRight = styled.div`
  display: flex;
`;

export const Image = styled.img`
  height: 9.6rem;
`;

export const PizzaCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  margin: 0.5rem 1.2rem;
`;

export const Title = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Ingredients = styled.span`
  color: #57534e;
  font-style: italic;
  text-transform: capitalize;
`;

export const NamePizza = styled.span`
  color: #302f2dff;
  font-weight: 500;
`;
export const UnitPrice = styled.span`
  color: #57534e;
`;
export const SoldOutLabel = styled.span`
  color: #57534e;
  text-transform: uppercase;
  font-weight: 600;
  font-size: 1.4rem;
`;

export const UpdateItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 3rem;
`;
