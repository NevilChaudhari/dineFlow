import Navbar from "./navbar";
import Sidebar from "./sidebar";

export default function mainLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex flex-col sm:flex-row w-full h-screen">
            <Navbar />
            <Sidebar />
            <div className="w-full h-full overflow-hidden">{children}</div>
        </div>
    );
}
