interface GreetingProps {
  name: string;
  age?: number; // 선택적 Props
  onClick?: () => void;
}

export default function Greeting({ name, age, onClick }: GreetingProps) {
  return (
    <div>
      <h2>
        안녕하세요, {name}
        {age ? ` (${age}세)` : " (나이 정보 없음)"}
      </h2>
      {onClick && <button onClick={onClick}>Click</button>}
    </div>
  );
}

