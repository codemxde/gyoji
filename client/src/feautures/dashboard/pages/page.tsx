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

// return (
//   <div
//     key={index}
//     className="font-mono min-w-[80%] max-w-full h-[55px] border hover:bg-slate-50/70 hover:cursor-pointer rounded-xl flex justify-center items-center relative group"
//   >
//     <p>{category.name.toUpperCase()}</p>
//     <Trash2Icon
//       onClick={() => handleDeleteCategory(category.id)}
//       className="absolute right-1.5 opacity-0 group-hover:opacity-100 size-5"
//     />
//   </div>
// );

import type { Category, Project, Task, ViewCategory } from "../types";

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
import { useEffect, useState } from "react";

import { MdLogout } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosArrowForward } from "react-icons/io";

import {
  allProjects as mockProjects,
  allCategories as mockCategories,
  allTasks as mockTasks,
} from "../data/mockData";
import { useNavigate } from "react-router-dom";
import TaskCard from "../components/task";
import { Spinner } from "@/components/ui/spinner";

const Dashboard = () => {
  // useEffect hook which loads all data on first mount
  useEffect(() => {
    // mimicking API Calls
    setTimeout(() => {
      // fetching all projects
      setProjects((projects) => (projects = mockProjects));

      // fetching all categories
      setCategories((categories) => (categories = mockCategories));

      // fetching all tasks
      setTasks((tasks) => (tasks = mockTasks));

      // set a default project after loading all projects
      // @ts-ignore
      setCurrentProject(() => mockProjects[0]);
    }, 2000);
  }, []);

  // load all existing projects of a user from an api
  const [projects, setProjects] = useState<Project[]>([]);

  // these categories will be fetched from api
  const [categories, setCategories] = useState<Category[]>([]);

  // these tasks will be fetched from an api
  const [tasks, setTasks] = useState<Task[]>([]);

  const [currentProject, setCurrentProject] = useState<Project>();

  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);

  const [allCategory, setAllCateogory] = useState<true | false>(true);

  // view or collapse the sidebar
  const [viewCategory, setViewCategory] = useState<ViewCategory>(true);

  const handleViewCategory = () => {
    setViewCategory((v) => !v);
  };

  const handleSelectCategory = (category: Category, isCategoryAll: true | false) => {
    // first remove any selected category
    // then filter todos based on selected category

    // checking if all is selected
    if (isCategoryAll) {
      setAllCateogory(true);
    } else {
      setAllCateogory(false);
    }

    // a custom category has been selected
    setCurrentCategory(category);
  };

  const handleDeleteCategory = (e: React.MouseEvent, categoryID: number) => {
    setCategories((categories) => {
      return categories.filter((category) => category.id !== categoryID);
    });

    setTasks((tasks) => {
      return tasks.filter((t) => t.categoryID !== categoryID);
    });

    setAllCateogory(true);
    e.stopPropagation();
  };

  const handleProjectChange = (value: string | undefined) => {
    if (value === undefined) return;

    const selectedProject: Project | undefined = projects.find(
      (project) => project.id === Number(value)
    );

    if (selectedProject === undefined) return;

    setCurrentProject(selectedProject);
    setAllCateogory(true);
  };

  const navigateTo = useNavigate();

  const endUserSession = () => {
    navigateTo("/auth");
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
          <h2 className="border-t flex justify-center items-center gap-x-2 font-mono">
            {currentProject ? <p>{currentProject.name.toUpperCase()}</p> : <Spinner />}
            <IoIosArrowForward />
            <p
              className="bg-slate-100 p-2 pl-3.5 pr-3.5
            "
            >
              {allCategory ? "All" : currentCategory?.name.toUpperCase()}
            </p>
          </h2>
        </header>

        {/* Categories */}
        <div className="p-8 flex flex-col gap-y-4">
          {/* Always there by default */}
          <div
            // onClick={() => handleSelectCategory({ projectID: currentProject.id })}
            onClick={() => {
              setAllCateogory(true);
              setCurrentCategory(null);
            }}
            className={`font-mono min-w-[80%] max-w-full h-[55px] border ${
              allCategory ? "bg-amber-200/70" : "bg-amber-200"
            }  hover:bg-slate-50/70 hover:cursor-pointer rounded-xl flex justify-center items-center`}
          >
            ALL
          </div>

          {/* Rendering categories based on the current project selected */}

          {categories
            .filter((category) => category.projectID === currentProject?.id)
            .map((category, index) => {
              return (
                currentProject?.id === category.projectID && (
                  <div
                    key={index}
                    onClick={() => handleSelectCategory(category, false)}
                    className={`font-mono min-w-[80%] max-w-full h-[55px] border ${
                      category.id === currentCategory?.id
                        ? "bg-amber-200/70"
                        : "bg-amber-200"
                    }  text-black hover:bg-slate-100 hover:cursor-pointer rounded-xl flex justify-center items-center relative group`}
                  >
                    <p>{category.name.toUpperCase()}</p>
                    <Trash2Icon
                      onClick={(e) => handleDeleteCategory(e, category.id)}
                      className="absolute right-1.5 opacity-0 group-hover:opacity-100 size-5"
                    />
                  </div>
                )
              );
            })}
        </div>
      </aside>

      {/* Kanban Space */}
      <main className=" grid grid-flow-col grid-rows-[80px_1fr]">
        <header className="border-b flex items-center relative ">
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
            <Select
              value={currentProject ? String(currentProject.id) : undefined}
              onValueChange={(value) => handleProjectChange(value)}
            >
              <SelectTrigger className="w-[180px] bg-white">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Project</SelectLabel>

                  {/* Render Projects Dynamically */}
                  {projects.map((project, index) => {
                    return (
                      <SelectItem key={index} value={String(project.id)}>
                        {project.name}
                      </SelectItem>
                    );
                  })}
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Logout */}
            <Tooltip>
              <TooltipTrigger>
                <MdLogout
                  onClick={endUserSession}
                  size={24}
                  className="text-slate-700 hover:cursor-pointer"
                />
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
          <section className="p-8 border-r flex flex-col gap-y-10 items-center">
            {/* Dynamically render tasks needed to done */}
            {tasks
              .filter((t) => t.projectID === currentProject?.id && t.status === "todo")
              .filter((t) => {
                if (allCategory) return true;

                return t.categoryID === currentCategory?.id;
              })
              .map((t) => {
                return <TaskCard description={t.description} />;
              })}
          </section>

          {/* In Progress Column */}
          <section className="p-8 border-r flex flex-col gap-y-10 items-center">
            {tasks
              .filter(
                (t) => t.projectID === currentProject?.id && t.status === "inProgress"
              )
              .filter((t) => {
                if (allCategory) return true;

                return t.categoryID === currentCategory?.id;
              })
              .map((t) => {
                return <TaskCard description={t.description} />;
              })}
          </section>

          {/* Finsihed Column */}
          <section className="p-8 flex flex-col gap-y-10 items-center">
            {tasks
              .filter(
                (t) => t.projectID === currentProject?.id && t.status === "completed"
              )
              .filter((t) => {
                if (allCategory) return true;

                return t.categoryID === currentCategory?.id;
              })
              .map((t) => {
                return <TaskCard description={t.description} />;
              })}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
