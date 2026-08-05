import Card from "../components/common/Card";
import Counter from "../components/common/Counter";
import { useAuth } from "../context/AuthContext";

const Demo = () => {
  const { user } = useAuth();
  return (
    <div className="parent">
      <Card name={user?.name} />
      <Counter />
    </div>
  );
};

export default Demo;
