import { Button } from "./ui/button";

type ButtomColor = "blue" | "red" | "green";

interface ButtomProps {
  name: string;
  color: ButtomColor;
  funcionanmiento: () => void;
}
const ButtomComponent = ({ name, color, funcionanmiento }: ButtomProps) => {
  const colorMap: Record<ButtomColor, string> = {
    blue: "bg-blue-500 hover:bg-blue-600 text-white",
    red: "bg-red-500 hover:bg-red-600 text-white",
    green: "bg-green-500 hover:bg-green-600 text-white",
  };

  return (
    <>
      <Button className={colorMap[color]} onClick={funcionanmiento}>
        {name}
      </Button>
    </>
  );
};

export default ButtomComponent;
