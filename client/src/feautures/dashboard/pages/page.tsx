import type { Category, ViewCategory } from "../types";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Trash2Icon } from "lucide-react";
import { useState } from "react";

import { MdLogout } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";

// className={`h-full grid ${
//         viewCategory ? "grid-cols-[300px_1fr]" : "grid-cols-[0px_1fr]"
//       } `}

// className={[
//         "h-full grid",
//         // Animate the first column using a CSS custom property
//         "[grid-template-columns:var(--sidebar)_1fr]",
//         "transition-[grid-template-columns] duration-300 ease-in-out",
//         viewCategory ? "[--sidebar:300px]" : "[--sidebar:0px]",
//       ].join(" ")}

const Dashboard = () => {
  const [viewCategory, setViewCategory] = useState<ViewCategory>(true);

  const defaultCategory: Category = {
    id: 0,
    name: "all",
  };

  // these categories will be fetched from api
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: "dsa" },
    { id: 2, name: "generative ai" },
  ]);

  const handleViewCategory = () => {
    setViewCategory((v) => !v);
  };

  return (
    <div
      className={`h-full grid ${
        viewCategory ? "grid-cols-[300px_1fr]" : "grid-cols-[0px_1fr]"
      } `}
    >
      {/* Navigation Sidebar */}

      <aside
        className={`border-r grid grid-flow-col grid-rows-[120px_1fr] min-w-0 overflow-hidden`}
      >
        <header className="border-b grid grid-flow-col grid-rows-[1fr_40px]">
          <div></div>
          <h2 className="border-t flex justify-center items-center font-mono">
            Categories
          </h2>
        </header>

        {/* Categories */}
        <div className="p-8 flex flex-col gap-y-4">
          {/* Always there by default */}
          <div className="font-mono min-w-[80%] max-w-full h-[55px] border hover:bg-slate-50/70 hover:cursor-pointer rounded-xl flex justify-center items-center">
            All
          </div>

          {categories.map((category) => {
            return (
              <div className="font-mono min-w-[80%] max-w-full h-[55px] border hover:bg-slate-50/70 hover:cursor-pointer rounded-xl flex justify-center items-center relative group">
                <p>{category.name.toUpperCase()}</p>
                <Trash2Icon className="absolute right-1.5 opacity-0 group-hover:opacity-100 size-5" />
              </div>
            );
          })}
        </div>
      </aside>

      {/* Kanban Space */}
      <main className=" grid grid-flow-col grid-rows-[80px_1fr]">
        <header className="border-b flex items-center relative bg-amber-50">
          {/* Hamburger Menu */}
          <RxHamburgerMenu
            onClick={handleViewCategory}
            size={28}
            className="absolute left-6 hover:cursor-pointer"
          />

          <h1 className="absolute left-[450px] text-3xl font-mono font-semibold">
            GYOJI
          </h1>

          {/* Project Navigation and Logout */}
          <div className="flex items-center gap-x-10 absolute right-12">
            {/* Change Project */}
            <Select>
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Project</SelectLabel>
                  <SelectItem value="untitled">untitled</SelectItem>
                  <SelectItem value="enterprise">enterprise</SelectItem>
                  <SelectItem value="home">home</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Logout */}
            <Tooltip>
              <TooltipTrigger>
                <MdLogout size={24} className="text-slate-700 hover:cursor-pointer" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Logout</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </header>

        {/* Status */}
        <div className="grid grid-cols-3 grid-rows-[40px_1fr]">
          <div className="border-b border-r flex justify-center items-center font-mono">
            Todos
          </div>
          <div className="border-b border-r flex justify-center items-center font-mono">
            In Progress
          </div>
          <div className="border-b flex justify-center items-center font-mono">
            Finished
          </div>

          {/* Todos Column */}
          <section className="border-r flex flex-col justify-around items-center">
            <div className="bg-red-100">Todo1</div>
            <div>Todo2</div>
            <div>Todo3</div>
          </section>

          {/* In Progress Column */}
          <section className="border-r flex flex-col justify-around items-center">
            <div>Todo1</div>
            <div>Todo2</div>
            <div>Todo3</div>
          </section>

          {/* Finsihed Column */}
          <section className=" flex flex-col justify-around items-center">
            <div>Todo1</div>
            <div>Todo2</div>
            <div>Todo3</div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
