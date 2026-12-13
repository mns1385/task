import { useState } from "react";
import AppFilter from "./AppFilter";
import AppItems from "./AppItems";

export default function AppList({ tasks }) {
    const [filter, setFilter] = useState('all');

    const itemsFiltered = filter === 'all'? tasks: tasks.filter((task) => task.status === filter);

  return (
        <div className="w-full mt-3">
            <AppFilter onChange={(e) => setFilter(e.target.value)} value={filter} />

            {itemsFiltered.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No tasks found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse mt-3 bg-white rounded-xl shadow-md">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="text-left p-4 font-bold text-gray-700">Title</th>
                                    <th className="text-left p-4 font-bold text-gray-700">Description</th>
                                    <th className="text-left p-4 font-bold text-gray-700">Status</th>
                                    <th className="text-left p-4 font-bold text-gray-700">Date Created</th>
                                    <th className="text-left p-4 font-bold text-gray-700">Actions</th>
                                </tr>
                            </thead>
                        <tbody>
                            {itemsFiltered.map((task) => (
                                <AppItems key={task.id} item={task} />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}