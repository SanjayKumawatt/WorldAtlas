import React from "react";
import Headers from "../UI/Headers";
import Footers from "../UI/Footer";
import { Outlet } from "react-router-dom";

function AppLayout() {
    return (
        <div>
            <Headers />
            <Outlet />
             <Footers />
        </div>
    );
}

export default AppLayout;