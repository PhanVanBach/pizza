import { useEffect, useState } from "react";
import { getMenu } from "../../services/apiRestaurant";
import * as S from "./styled";
import Loader from "../../ui/Loader";
import MenuItem from "./MenuItem";

export type MenuItemTypeProps = {
  id: number;
  name: string;
  unitPrice: number;
  imageUrl: string;
  ingredients: string[];
  soldOut: boolean;
};

const Menu = () => {
  const [menu, setMenu] = useState<MenuItemTypeProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await getMenu();
        setMenu(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  if (loading) return <Loader />;

  return (
    <S.Menu>
      {menu.map((item) => (
        <MenuItem pizza={item} key={item.id} />
      ))}
    </S.Menu>
  );
};

export default Menu;
