
export default function RegistrantInformation() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-primary dark:text-white text-xl font-bold font-display mb-4">Registrant Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div><p className="text-gray-500 dark:text-gray-400">Full Name</p><p className="font-medium text-neutral dark:text-white">Liam Johnson</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Date of Birth</p><p className="font-medium text-neutral dark:text-white">May 10, 2010</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Email Address</p><p className="font-medium text-neutral dark:text-white">liam.j@email.com</p></div>
                <div><p className="text-gray-500 dark:text-gray-400">Phone Number</p><p className="font-medium text-neutral dark:text-white">(555) 123-4567</p></div>
                <div className="md:col-span-2"><p className="text-gray-500 dark:text-gray-400">Address</p><p className="font-medium text-neutral dark:text-white">123 Innovation Drive, Techville, TX 75001</p></div>
                <div className="md:col-span-2 border-t border-gray-200 dark:border-gray-700 mt-2 pt-4">
                    <h3 className="text-primary dark:text-white text-base font-bold font-display mb-2">Emergency Contact</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                        <div><p className="text-gray-500 dark:text-gray-400">Contact Name</p><p className="font-medium text-neutral dark:text-white">Sarah Johnson</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Relationship</p><p className="font-medium text-neutral dark:text-white">Mother</p></div>
                        <div><p className="text-gray-500 dark:text-gray-400">Contact Phone</p><p className="font-medium text-neutral dark:text-white">(555) 987-6543</p></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
