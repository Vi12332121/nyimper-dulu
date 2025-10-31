
import { Button } from "@/components/ui/button";

export default function RegistrationsActions() {
    return (
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Bulk Actions:</span>
                <Button variant="link" className="ml-2 text-primary p-0 h-auto">Approve Selected</Button>
                <Button variant="link" className="ml-2 text-accent-2 p-0 h-auto">Deny Selected</Button>
                <Button variant="link" className="ml-2 text-primary p-0 h-auto">Export Selected</Button>
            </div>
            <div className="flex items-center space-x-1">
                <Button variant="ghost" size="sm">Previous</Button>
                <Button variant="ghost" size="sm" className="bg-gray-100 dark:bg-gray-700 font-medium">1</Button>
                <Button variant="ghost" size="sm">2</Button>
                <Button variant="ghost" size="sm">3</Button>
                <Button variant="ghost" size="sm">Next</Button>
            </div>
        </div>
    );
}
