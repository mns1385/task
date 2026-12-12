import { CircleCheck, CircleDashed, RotateCw, Ban} from "lucide-react";
import { useEffect, useState } from "react";

const statuses = {
    total: {class: 'text-blue-500 bg-blue-200', title: 'Total Tasks', icon: <CircleCheck/>}, 
    done: {class: 'text-green-500 bg-green-200', title: 'Done Tasks', icon: <CircleDashed/>},
    waiting: {class: 'text-orange-500 bg-orange-200', title: 'Waiting Tasks', icon: <RotateCw/>},
    cancelled: {class: 'text-red-500 bg-red-200', title: 'Cancelled Tasks', icon: <Ban/>} 
};

function number(tasks, status) {
    if (status === "total") {
        return tasks.length;
    }

    return tasks.filter((t) => t.status === status).length;
}

export function TotalCard({status, tasks}) {
    const { class: classColor, title, icon: Icon } = statuses[status];
    const numTasks = number(tasks, status);

    return (
        <div className={`p-2 bg-white hover:shadow-xl w-full ${classColor}`}>
            <div className="flex items-center justify-center gap-2">
                {Icon}
                <h1 className="text-md font-bold text-center">
                    {title}
                </h1>
            </div>
            <h1 className="text-center w-full text-2xl font-bold">
                {numTasks}
            </h1>
        </div>
    );
}