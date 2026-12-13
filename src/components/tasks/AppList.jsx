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
            <AppItems/>
        </div>
    );
}