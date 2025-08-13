import { useDispatch, useSelector } from "react-redux";
import { Button } from "../../ui/Button";
import type { MenuItemTypeProps } from "./Menu";
import * as S from "./styled";
import { addCart, getCurrentQuantity } from "../../store/slices/cartSlice";
import UpdateItemQuantity from "../cart/UpdateItemQuantity";
import DeleteItem from "../cart/DeleteItem";

type MenuItemType = {
  pizza: MenuItemTypeProps;
};

const MenuItem = ({ pizza }: MenuItemType) => {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  const dispatch = useDispatch();

  const currentQuantity = useSelector(getCurrentQuantity(id));

  const isInCart = currentQuantity > 0;

  const handleAddToCart = () => {
    const newItem = {
      pizzaId: id,
      name,
      unitPrice,
      quantity: 1,
      totalPrice: unitPrice * 1,
    };

    dispatch(addCart(newItem));
  };

  return (
    <S.MenuItemWrapper>
      <S.MenuItemRight>
        <S.Image src={imageUrl} alt="pizza" />
        <S.PizzaCard>
          <S.Title>
            <S.NamePizza>{name}</S.NamePizza>
            <S.Ingredients>{ingredients.join(", ")}</S.Ingredients>
          </S.Title>
          {soldOut ? (
            <S.SoldOutLabel>Sold out</S.SoldOutLabel>
          ) : (
            <S.UnitPrice>{unitPrice}.00 $</S.UnitPrice>
          )}
        </S.PizzaCard>
      </S.MenuItemRight>
      {isInCart ? (
        <S.UpdateItem>
          <UpdateItemQuantity pizzaId={id} currentQuantity={currentQuantity} />
          <DeleteItem pizzaId={id} />
        </S.UpdateItem>
      ) : (
        <Button size="small" onClick={handleAddToCart}>
          Add To Cart
        </Button>
      )}
    </S.MenuItemWrapper>
  );
};

export default MenuItem;
