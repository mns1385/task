import {ListTodo, RefreshCcw, Plus} from 'lucide-react'
import AppButton from './ui/AppButton';
import { TotalCard } from './tasks/TotalCard';
import { useEffect, useState } from 'react';
import { AppLoading } from './ui/AppLoading';
import AppError from './ui/AppError';
import AddNew from './tasks/AddNew';
import AppList from './tasks/AppList';

const dataBase = import.meta.env.VITE_DATA_BASE

export function AppTask() {
    const [loading, setLoading] = useState(false);
    const [openAddTask, setOpenAddTask] = useState(false);
    const [tasks, setter] = useState([]);
    const [error, setError] = useState(null);

    async function getData() {
        const controller = new AbortController();

        setError(null);
        setLoading(true);
        
        try {
            const res = await fetch(dataBase, { signal: controller.signal});
        
            if (!res.ok) {
                throw new Error("Error retrieving information!")
            }
            
            const data = await res.json();
            setter(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <div className="bg-gray-200 w-full min-h-screen mx-4 md:mx-6 lg:mx-8 rounded-2xl my-4 p-4 md:p-6 lg:p-8 shadow-xl">
            {openAddTask && <AddNew onClose={() => setOpenAddTask(false)} onAdded={() => {getData(); setOpenAddTask(false); }}/>}
            
            {/*Header */}
            <div className="w-full p-2 md:p-3 lg:p-4 border-b border-gray-300">
                <div className="flex items-center justify-between w-full">
                    <div className="w-max flex items-center justify-between gap-3">
                    
                        {/*Avatar */}
                        <div className="p-3 rounded-full bg-gradient-to-br from-blue-700 to-purple-500">
                            <ListTodo className="text-white size-8"/>
                        </div>

                        {/*Title */}
                        <div>
                            <h1 className="text-xl font-bold">
                                Task Management
                            </h1>
                            <p className="text-md text-gray-600">
                                Creating, changing the status of, and deleting tasks
                            </p>
                        </div>
                    </div>

                    {/*Add Button */}
                    <div className='hidden md:flex items-center justify-center gap-4'>
                        <AppButton type="cancle" value="" size="md" width="max"
                        onClick={() => getData()}>
                            <RefreshCcw size={20}/>
                        </AppButton>

                        <AppButton type="add" value="Add Task" size="md" width="max"
                        onClick={() => setOpenAddTask(true)}>
                            <Plus size={18}/>
                        </AppButton>
                    </div>
                </div>

                {/*Mobile Add Button */}
                <div className='mt-5 md:hidden'>
                    <AppButton type="add" value="Add Task" size="md" width="full"
                    onClick={() => setOpenAddTask((prev) => !prev)}>
                        <Plus size={18}/>
                    </AppButton>
                </div>
            </div>

            {/*Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-2 md:p-4 lg:p-6 w-full'>
                {!loading? <TotalCard status="total" tasks={tasks}/>: <AppLoading/>}
                {!loading? <TotalCard status="done" tasks={tasks}/>: <AppLoading/>}
                {!loading? <TotalCard status="waiting" tasks={tasks}/>: <AppLoading/>}
                {!loading? <TotalCard status="cancelled" tasks={tasks}/>: <AppLoading/>}
            </div>

            {error && <AppError message={error} type="error"/>}

            {/*Tasks */}
            <div className='w-full'>
                <AppList tasks={tasks}/>
            </div>
        </div>
    );
}