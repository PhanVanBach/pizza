import styled from "styled-components";
import OrderItem from "./OrderItem";
import UpdateOrder from "./UpdateOrder";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOrder } from "../../services/apiRestaurant";
import Loader from "../../ui/Loader";

function Order() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log(order);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await getOrder(orderId ?? "");
        setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);

  if (!order) return;

  if (isLoading) return <Loader />;

  return (
    <Wrapper>
      <Header>
        <Title>Order #{orderId} status</Title>
        <StatusGroup>
          {order?.priority && <PriorityTag>Priority</PriorityTag>}
          <StatusTag>{order?.status} order</StatusTag>
        </StatusGroup>
      </Header>

      <DeliveryInfo>
        <p>Only 20 minutes left 😃</p>
        <small>(Estimated delivery: 14:20)</small>
      </DeliveryInfo>

      <CartList>
        {order.cart.map((item: any) => (
          <OrderItem
            key={item.pizzaId}
            item={item}
            isLoadingIngredients={false}
            ingredients={["cheese", "tomato"]}
          />
        ))}
      </CartList>

      <PriceBox>
        <p>Price pizza: ${order.orderPrice}</p>
        {order.priority && <p>Price priority: ${order.priorityPrice}</p>}
        <Total>
          To pay on delivery: ${order.orderPrice + order.priorityPrice}
        </Total>
      </PriceBox>

      {!order.priority && <UpdateOrder />}
    </Wrapper>
  );
}

export default Order;

/* ===== styled ===== */
const Wrapper = styled.div`
  padding: 2.4rem 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 600;
`;

const StatusGroup = styled.div`
  display: flex;
  gap: 0.8rem;
`;

const PriorityTag = styled.span`
  background: #ef4444;
  color: #fff;
  font-weight: 600;
  padding: 0.4rem 1.2rem;
  border-radius: 9999px;
  text-transform: uppercase;
  font-size: 1.2rem;
`;

const StatusTag = styled(PriorityTag)`
  background: #22c55e;
`;

const DeliveryInfo = styled.div`
  background: #e7e5e4;
  padding: 1.6rem 2.4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  p {
    font-weight: 500;
  }

  small {
    color: #78716c;
    font-size: 1.2rem;
  }
`;

const CartList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid #e7e5e4;
  border-bottom: 1px solid #e7e5e4;

  & > li + li {
    border-top: 1px solid #e7e5e4;
  }
`;

const PriceBox = styled.div`
  background: #e7e5e4;
  padding: 1.6rem 2.4rem;

  p {
    font-size: 1.4rem;
    color: #57534e;
  }
`;

const Total = styled.p`
  font-weight: 700;
  font-size: 1.6rem;
  margin-top: 0.8rem;
`;
