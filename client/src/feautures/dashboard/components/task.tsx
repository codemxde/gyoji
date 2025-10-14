interface TaskCardProps {
  description: string;
}

const TaskCard = ({ description }: TaskCardProps) => {
  return (
    <div className="p-4 w-[80%] min-h-[100px] rounded-xl bg-black text-white flex justify-center items-center hover:cursor-grab hover:bg-black/80 ">
      {description}
    </div>
  );
};

export default TaskCard;
