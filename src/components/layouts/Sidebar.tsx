// import { ThemeToggle } from "@/modules/theme/components/ThemeToggle";

export default function Sidebar() {
  return (
    <aside className="h-full w-64 border-r bg-white dark:bg-gray-900 dark:border-gray-800 p-4">
      <div className="font-semibold mb-4">CRM</div>

      <div className="mt-auto pt-6">{/* <ThemeToggle /> */}</div>
    </aside>
  );
}
