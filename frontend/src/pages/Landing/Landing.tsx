import { Button } from "../../components/pieces/button";
import { toggleTheme } from "../../features/theme/themeSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";

const Landing = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  return (
    <div>
      <h1>Landing Page</h1>
      <Button onClick={() => dispatch(toggleTheme())}>Thème : {mode}</Button>
    </div>
  );
};

export default Landing;
