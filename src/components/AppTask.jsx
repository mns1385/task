import {ListTodo, Plus} from 'lucide-react'
import AppButton from './ui/AppButton';
import { TotalCard } from './tasks/TotalCard';
import { useState } from 'react';

export function AppTask() {
    const tasks = useState()
    const isLoading = useState(false)

    return (
        <div className="bg-gray-200 w-full min-h-screen mx-4 md:mx-6 lg:mx-8 rounded-2xl my-4 p-4 md:p-6 lg:p-8 shadow-xl">
            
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
                    <div className='hidden md:inline-block'>
                        <AppButton type="add" value="Add Task" size="md" width="max"
                        onClick={addTask}>
                            <Plus size={18}/>
                        </AppButton>
                    </div>
                </div>

                {/*Mobile Add Button */}
                <div className='mt-5 md:hidden'>
                    <AppButton type="add" value="Add Task" size="md" width="full"
                    onClick={}>
                        <Plus size={18}/>
                    </AppButton>
                </div>
            </div>

            {/*Cards */}
            <div className='grad grad-cols-1 md:grad-cols-2 lg:grad-cols-3 gap-4 p-2 md:p-4 lg:p-6 w-full'>
                <TotalCard status="total" tasks={tasks}/>
            </div>

            {/*Tasks */}
            <div>
                {/*Search and filter */}

                {/*Table */}
            </div>
        </div>
    );
}