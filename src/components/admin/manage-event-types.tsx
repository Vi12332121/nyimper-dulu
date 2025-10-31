'use client';

const eventTypes = ["Coding Camp", "Leadership Workshop", "Bootcamp"];

export default function ManageEventTypes() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="font-display text-lg font-bold text-neutral dark:text-white mb-4">Manage Event Types</h3>
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-type-name">Event Type Name</label>
                    <input className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:ring-primary focus:border-primary dark:text-white" id="event-type-name" placeholder="e.g. Coding Camp" type="text" />
                </div>
                <button className="w-full flex justify-center items-center gap-2 h-10 px-4 rounded-lg bg-primary text-white text-sm font-bold hover:opacity-90 transition-opacity" type="submit">
                    <span className="material-symbols-outlined text-lg">add</span>
                    <span>Add New Event Type</span>
                </button>
            </form>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-4">
                <ul className="space-y-2">
                    {eventTypes.map((type) => (
                        <li key={type} className="flex justify-between items-center p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <span className="text-sm text-neutral dark:text-gray-200">{type}</span>
                            <div className="flex items-center gap-2">
                                <button className="text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-accent-1/90">
                                    <span className="material-symbols-outlined text-xl">edit</span>
                                </button>
                                <button className="text-gray-500 dark:text-gray-400 hover:text-accent-2">
                                    <span className="material-symbols-outlined text-xl">delete</span>
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
