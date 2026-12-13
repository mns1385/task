import { useState } from "react";
import AppFilter from "./AppFilter";
import AppItems from "./AppItems";

export default function AppList(props) {
    const {tasks} = props
    const [filter, setFilter] = useState('all');
    const [itemsFiltered, setItemsFiltered] = useState(tasks);

    function filtered() {
        if (filter == 'all') {
            setItemsFiltered(tasks);
        } else {
            setItemsFiltered(tasks.filter((task) => task.status === filter));
        }
    }
    
    return (
        <div className="w-full mt-3">
            <AppFilter onChange={(e) => {setFilter(e.target.value); filtered()}} value={filter}/>

            <table className="w-full border-collapse mt-3 bg-white rounded-xl overflow-y-auto shadow-md">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="text-left p-4 font-bold text-gray-700">Title</th>
                        <th className="text-left p-4 font-bold text-gray-700">Description</th>
                        <th className="text-left p-4 font-bold text-gray-700">Status</th>
                        <th className="text-left p-4 font-bold text-gray-700">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <AppItems item={tasks[0]}/>
                </tbody>
            </table>
        </div>
    );
}