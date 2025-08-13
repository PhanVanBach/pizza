import React, { useState } from "react";
import styled from "styled-components";

const SearchOrder = () => {
  const [query, setQuery] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  return (
    <FromWrapper onSubmit={handleSubmit}>
      <StyledInput
        placeholder="Search order id #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </FromWrapper>
  );
};

export default SearchOrder;

const FromWrapper = styled.form`
  width: 28rem;
  align-items: center;
`;

const StyledInput = styled.input`
  width: 100%;
  border-radius: 9999px;
  background-color: #fff;
  padding: 0.8rem 1rem;
  font-size: 1.6;
  transition: all 0.3s ease;
  border: none;

  &::placeholder {
    color: #a8a29e;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(254, 4, 0, 0.5);
  }

  @media (max-width: 640px) {
    width: 16rem;
    &:focus {
      width: 18rem;
    }
  }
`;
