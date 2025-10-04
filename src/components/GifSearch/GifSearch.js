import styled from "styled-components";

export const Header = styled.header`
  padding: 40px 0 ;
`;

export const Form = styled.form`
  display: flex;
  gap: 32px; 
`;

export const Button = styled.button`
  padding: 16px 20px;
  background-color:rgb(26, 48, 163);
  color: #ffffff;
  font-size: 20px;

  &:hover, &:focus{
    background-color:rgb(45, 71, 204);
  }
`;

export const Input = styled.input`
  font-size: 20px;
  padding: 16px 20px;
  background-color:rgb(6, 18, 77);
  color: #ffffff;
  border: none;

  &::placeholder{
  color: #ffffff;
  
  }
`;