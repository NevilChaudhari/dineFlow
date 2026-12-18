import Navbar from "./navbar";
import Sidebar from "./sidebar";

export default function mainLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex flex-col sm:flex-row w-full h-screen">
            {/* <div className="absolute inset-0 bg-[url('/bg1.png')] bg-center bg-cover blur-xs scale-100" /> */}
            <div className="relative z-10 flex flex-col sm:flex-row w-full h-full">
                <Navbar />
                <Sidebar />

                <main className="relative z-10 flex-1 overflow-auto bg-[#FAF9F6]">
                    {children}
                </main>
            </div>
        </div>
    );
}
