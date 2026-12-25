import { Component } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Nav from "./components/Nav";
import { SmoothScroll, ScrollManager, ProgressBar } from "./components/Chrome";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import ArticleDetail from "./pages/ArticleDetail";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-[#111827] text-[#F5F3EF] flex items-center justify-center p-8">
                    <div className="text-center">
                        <p className="font-extrabold text-3xl tracking-tight">Something broke.</p>
                        <button
                            onClick={() => this.setState({ hasError: false })}
                            className="mt-6 rounded-full bg-[#1D4DFF] text-white font-bold px-6 py-3"
                        >
                            Reload the site
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function App() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <SmoothScroll />
                <ScrollManager />
                <ProgressBar />
                <Nav />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/project/:slug" element={<ProjectDetail />} />
                    <Route path="/insights/:slug" element={<ArticleDetail />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                <Toaster position="bottom-center" theme="dark" />
            </ErrorBoundary>
        </BrowserRouter>
    );
}
