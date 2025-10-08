export default TodoItem;

import SplitText from "./SplitText.jsx";

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

function TodoItem({ todo, onDelete, onToggle, index }) {
  return (
    // todo 完成状态的中划线
    // todo 删除时的退出动画
    <div
      className="flex justify-center items-center"
      style={{ color: todo.completed ? 'green' : 'black' }}
    >
      <SplitText
        text={todo.text}
        className="text-2xl font-semibold text-center"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        onLetterAnimationComplete={handleAnimationComplete}
        onClick={onToggle}
      />
      <span onClick={() => onDelete(index)} className="ml-5">X</span>
      <span onClick={() => onToggle(index)} className="ml-5">√</span>
    </div>
  );
}
