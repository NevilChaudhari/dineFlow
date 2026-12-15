import Sidebar from "./sidebar";

export default function mainLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="flex w-full h-screen">
            <Sidebar />
            <div className="w-full h-full overflow-hidden">{children}</div>
        </div>
    );
}
