import styled from "styled-components";
import { Button } from "../../ui/Button";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import React, { useState } from "react";
import { createOrder } from "../../services/apiRestaurant";
import { useNavigate } from "react-router-dom";

function CreateOrder() {
  const username = useSelector((state: RootState) => state.user.username);
  const cart = useSelector((state: RootState) => state.cart.cart);
  const [formData, setFormData] = useState({
    customer: username,
    phone: "",
    address: "",
    priority: false,
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newOrder = {
      ...formData,
      cart,
    };

    try {
      const data = await createOrder(newOrder);
      navigate(`/order/${data.id}`);
      console.log("Order created:", data);
    } catch (err) {
      console.error(err);
    }
  }
  return (
    <Wrapper>
      <Heading>Ready to order? Let's go!</Heading>

      <Form onSubmit={handleSubmit}>
        <FormRow>
          <Label>First Name</Label>
          <Input
            type="text"
            name="customer"
            defaultValue={username}
            onChange={handleChange}
            required
            value={formData.customer}
          />
        </FormRow>

        <FormRow>
          <Label>Phone number</Label>
          <Input
            type="tel"
            name="phone"
            required
            inputMode="numeric"
            pattern="[0-9]{10,11}"
            title="Vui lòng nhập 10–11 chữ số"
            value={formData.phone}
            onChange={handleChange}
          />
        </FormRow>

        <FormRow style={{ position: "relative" }}>
          <Label>Address</Label>
          <Input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
          <ButtonGetPosition>
            <button
              style={{ borderRadius: "99rem", padding: "0.2rem 1.2rem" }}
              type="button"
            >
              Get position
            </button>
          </ButtonGetPosition>
        </FormRow>

        <PriorityRow>
          <CheckBox
            type="checkbox"
            id="priority"
            name="priority"
            checked={formData.priority}
            onChange={handleChange}
          />
          <Label htmlFor="priority">Want to give your order priority?</Label>
        </PriorityRow>
        <Button>Order now from $25</Button>
      </Form>
    </Wrapper>
  );
}

export default CreateOrder;

/* ===== styled ===== */
const Wrapper = styled.div`
  padding: 2.4rem 1.6rem;
`;

const Heading = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 2.4rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FormRow = styled.div`
  display: flex;
  gap: 0.8rem;
  position: relative;
`;

const Label = styled.label`
  font-weight: 500;
  flex-basis: 20rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1.2rem;
  border: 1px solid #d6d3d1;
  border-radius: 99rem;
  font-size: 1.4rem;
  transition: all 0.4s;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(254, 4, 0, 0.5);
  }
`;

const CheckBox = styled.input`
  width: 2rem;
  height: 2rem;
`;

const ButtonGetPosition = styled.div`
  position: absolute;
  right: 8.2px;
  top: 5.5px;
`;

const PriorityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;
