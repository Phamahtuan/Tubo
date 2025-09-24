// apps/web/app/routes/workspace.tsx
import { Label } from "@radix-ui/react-label";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { cn } from "~/lib/utils";

export default function WorkspaceName() {
    const [workspace, setWorkspace] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(`Workspace name: ${workspace}`);
        // hoặc xử lý logic tạo workspace ở đây
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
            <div className="w-full max-w-md rounded-xl bg-white dark:bg-gray-800 shadow-lg p-6">
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4 text-center">
                    Tạo Workspace mới
                </h1>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <Label htmlFor="workspaceName">Tên Workspace</Label>
                        <Input
                            id="workspaceName"
                            placeholder="Nhập tên workspace..."
                            value={workspace}
                            onChange={(e) => setWorkspace(e.target.value)}
                            className="mt-1"
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Tạo Workspace
                    </Button>
                </form>
            </div>
        </div>
    );
}
