import Header from "@/components/Header";
import MovieList from "@/components/MovieList";
import Sidebar from "@/components/Sidebar";
import MainFeed from "@/components/MainFeed";

export default function Dashboard() {
  return (
    <>
      <div className="text-[#0F1419] min-h-screen max-w-350 mx-auto flex justify-center">
        <Sidebar />
        <MainFeed />
      </div>
    </>
  );
}
