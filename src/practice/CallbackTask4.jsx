import { useCallback } from "react";

function Button({ onClick, label }) {
  return <button onClick={onClick}>{label}</button>;
}

function CallbackTask4() {

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <div>

      <Button label="A" onClick={handleClick} />
      <Button label="B" onClick={handleClick} />
      <Button label="C" onClick={handleClick} />

    </div>
  );
}

export default CallbackTask4;