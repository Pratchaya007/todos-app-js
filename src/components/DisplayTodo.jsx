import { IoTrashBinOutline } from "react-icons/io5";

const DisplayTodo = ({ id, text, isComplere, deletetodo, toggle }) => {
  return (
    <div className="flex items-center my-3 gap-2 bg-green-400 py-1 rounded-2xl px-4">
      <div
        className="flex flex-1 items-center cursor-pointer gap-2"
        onClick={() => {
          toggle(id);
        }}
      >
        <p className={isComplere ? 'line-through': ''}>{text}</p>
      </div>
      <IoTrashBinOutline
        onClick={() => {
          deletetodo(id);
        }}
      />
    </div>
  );
};
export default DisplayTodo;
