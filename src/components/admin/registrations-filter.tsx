
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RegistrationsFilter() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="relative">
                <span className="material-symbols-outlined text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 text-sm">search</span>
                <Input className="pl-9" placeholder="Search registrants..." type="text" />
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="All Events/Camps" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Events/Camps</SelectItem>
                        <SelectItem value="coding-camp">Summer Coding Camp</SelectItem>
                        <SelectItem value="robotics-workshop">Advanced Robotics Workshop</SelectItem>
                        <SelectItem value="leadership-bootcamp">Leadership Bootcamp</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Any Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="any">Any Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="denied">Denied</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Any Payment Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="any">Any Payment Status</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="refunded">Refunded</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
