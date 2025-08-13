import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { Button } from "../../ui/Button";
import { useDispatch } from "react-redux";
import { updateName } from "../../store/slices/useSlice";

function CreateUser() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username) return;

    dispatch(updateName(username));

    navigate("/menu");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Intro>👋 Welcome! Please start by telling us your name:</Intro>

      <Input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setUsername(e.target.value)
        }
        aria-label="Your full name"
      />

      {username !== "" && (
        <div>
          <Button>Start ordering</Button>
        </div>
      )}
    </Form>
  );
}

export default CreateUser;

const Form = styled.form`
  display: block;
`;

const Intro = styled.p`
  margin-bottom: 1rem;
  font-size: 1.6rem;
  color: #57534e;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const Input = styled.input`
  width: 28rem;
  margin-bottom: 2rem;
  border-radius: 9999px;
  padding: 0.8rem 2rem;
  font-size: 1.8rem;
  background-color: #fff;
  border: 1px solid #e7e5e4;
  color: #57534e;
  transition: all 0.4s;

  &::placeholder {
    color: #a8a29e;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(254, 4, 0, 0.5);
  }
`;
