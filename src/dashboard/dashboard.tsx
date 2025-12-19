
import { useEffect, useState } from "react";
import "./dashboard.css";
import AppBar from './billAppBar.tsx';
import TabComponent from './tabComponent.tsx';
import ErrorBoundary from './errorboundary.tsx';

export default function Dashboard() {
    return (
        <div>
            <ErrorBoundary>
                <AppBar />
                <TabComponent />
            </ErrorBoundary>
        </div>)


}