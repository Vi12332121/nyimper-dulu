'use client';

const tags = ["Summer", "Beginner", "Advanced", "Online"];

export default function ManageTags() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="font-display text-lg font-bold text-neutral dark:text-white mb-4">Manage Tags</h3>
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="tag-name">Tag Name</label>
                    <input className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:ring-primary focus:border-primary dark:text-white" id="tag-name" placeholder="e.g. Summer" type="text" />
                </div>
                <button className="w-full flex justify-center items-center gap-2 h-10 px-4 rounded-lg bg-primary text-white text-sm font-bold hover:opacity-90 transition-opacity" type="submit">
                    <span className="material-symbols-outlined text-lg">add</span>
                    <span>Add New Tag</span>
                </button>
            </form>
            <div className="border-t border-gray-200 dark:border-gray-700 mt-6 pt-4">
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 text-neutral dark:text-gray-200 text-xs font-medium px-2.5 py-1 rounded-full">
                            {tag}
                            <button className="text-gray-500 dark:text-gray-400 hover:text-accent-2">
                                <span className="material-symbols-outlined !text-sm">close</span>
                            </button>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
