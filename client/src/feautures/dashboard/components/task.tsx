import { CiEdit } from "react-icons/ci";
import { MdEdit } from "react-icons/md";

import { Trash2Icon } from "lucide-react";

interface TaskCardProps {
  description: string;
}

const TaskCard = ({ description }: TaskCardProps) => {
  return (
    // <div className="p-4 w-[80%] min-h-[100px] rounded-xl bg-black text-white flex justify-center items-center hover:cursor-grab hover:bg-black/80 ">
    //   {description}
    // </div>

    // Adding Edit and Delete Functionalitues
    <div className="p-4 w-[85%] min-h-[100px] rounded-xl bg-black text-white flex gap-x-6 items-center hover:cursor-grab hover:bg-black/80 group">
      <p>{description}</p>
      <div className="h-full p-1 w-[20px] flex flex-col justify-between items-center opacity-0 group-hover:opacity-100 group-hover:cursor-pointer">
        <MdEdit className="size-5 hover:size-6 hover:text-amber-300" />
        <Trash2Icon className="size-5 hover:size-6 hover:text-red-400" />
      </div>
    </div>
  );
};

export default TaskCard;
