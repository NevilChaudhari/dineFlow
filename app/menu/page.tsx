import { Suspense } from "react";
import MenuUI from "./menuUI";
import MenuLoading from "./loading";

export default function Menu() {
    return (
        <Suspense fallback={<MenuLoading />}>
            <MenuUI />
        </Suspense>
    )
}