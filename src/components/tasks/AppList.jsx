import { useState } from "react";
import AppFilter from "./AppFilter";
import AppItems from "./AppItems";

export default function AppList(tasks) {
    const [filter, setFilter] = useState('all');
    const [itemsFiltered, setItemsFiltered] = useState();

    function filtered() {
        if (filter == 'all') {
            setItemsFiltered(tasks);
        } else {
            setItemsFiltered(tasks.filter((task) => task.status == filter));
        }
    }
    
    return (
        <div className="w-full mt-3">
            <AppFilter onChange={(e) => {setFilter(e.target.value); filtered()}} value={filter}/>

            <table className="w-full border-collapse bg-white rounded-xl overflow-y-auto shadow-md">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="text-left p-4 font-bold text-gray-700">Title</th>
                        <th className="text-left p-4 font-bold text-gray-700">Description</th>
                        <th className="text-left p-4 font-bold text-gray-700">Status</th>
                        <th className="text-left p-4 font-bold text-gray-700">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {itemsFiltered.map((item) => <AppItems key={item.id} item={item}/>)}
                </tbody>
            </table>
        </div>
    );
}