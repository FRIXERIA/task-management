import PageManagement from "./components/PageManagement";
import TaskProvider from "./context/context";

function App() {
  return (
    <TaskProvider>
      <TaskManagementApp className="min-h-screen w-full bg-gray-100 p-[50px] justify-center items-start flex flex-row" />
    </TaskProvider>
  );
}
function TaskManagementApp() {
  return (
    <div  className=" w-full min-h-screen bg-gray-100 p-[50px]">
      <PageManagement />
    </div>
  );
}
export default App;
