import {ListTodo, Plus} from 'lucide-react'

export function AppTask() {
    return (
        <div className="bg-gray-200 w-full min-h-screen mx-4 md:mx-6 lg:mx-8 rounded-2xl my-4 p-4 md:p-6 lg:p-8">
            
            <div className="flex items-center justify-between w-full p-3">
                
                <div className="w-max flex items-center justify-between gap-3">
                    <div className="p-3 rounded-full bg-gradient-to-br from-blue-700 to-purple-500">
                        <ListTodo className="text-white size-8"/>
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">
                            Task Management
                        </h1>
                        <p className="text-md text-gray-600">
                            Creating, changing the status of, and deleting tasks
                        </p>
                    </div>
                </div>

                <div>
                    
                </div>
            </div>
        </div>
    );
}