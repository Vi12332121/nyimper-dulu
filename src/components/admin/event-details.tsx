
export default function EventDetails() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Event & Camp Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Event/Camp Name</p><p className="font-medium text-neutral dark:text-white">Summer Coding Camp</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Event Dates</p><p className="font-medium text-neutral dark:text-white">July 15 - July 26, 2024</p></div>
                <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Chosen Options</p>
                    <ul className="list-disc list-inside mt-1 font-medium text-neutral dark:text-white">
                        <li>Workshop: Beginner Python</li>
                        <li>Accommodation: On-site Dormitory</li>
                        <li>Meal Plan: Full Board</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
