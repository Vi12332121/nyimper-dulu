
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function AddEventPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
                <div className="flex flex-col gap-2 mb-8">
                    <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Add New Event / Camp</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Fill out the details below to create a new event or camp listing.</p>
                </div>
                <form className="space-y-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Event Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-name">Event Name</Label>
                                <Input id="event-name" placeholder="e.g. Summer Coding Camp" type="text" />
                            </div>
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-description">Detailed Description</Label>
                                <Textarea id="event-description" placeholder="Provide a comprehensive description of the event..." rows={5}></Textarea>
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="start-date">Start Date</Label>
                                <Input id="start-date" type="date" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="end-date">End Date</Label>
                                <Input id="end-date" type="date" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="duration">Duration</Label>
                                <Input id="duration" placeholder="e.g. 5 Days, 9am - 4pm" type="text" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="location">Location</Label>
                                <Input id="location" placeholder="e.g. Online or Innovation Hub" type="text" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="max-capacity">Maximum Capacity</Label>
                                <Input id="max-capacity" placeholder="50" type="number" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="instructors">Required Instructors</Label>
                                <Input id="instructors" placeholder="2" type="number" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Registration &amp; Pricing</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="reg-open-date">Registration Opening</Label>
                                <Input id="reg-open-date" type="datetime-local" />
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="reg-close-date">Registration Closing</Label>
                                <Input id="reg-close-date" type="datetime-local" />
                            </div>
                            <div className="md:col-span-2">
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="price">Price ($)</Label>
                                <div className="relative">
                                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">$</span>
                                    <Input className="pl-7" id="price" placeholder="499.00" type="number" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-6">
                        <h2 className="text-xl font-bold text-primary dark:text-white font-display">Categorization</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-type">Event Type / Category</Label>
                                <Select>
                                    <SelectTrigger id="event-type">
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="coding-camp">Coding Camp</SelectItem>
                                        <SelectItem value="leadership-workshop">Leadership Workshop</SelectItem>
                                        <SelectItem value="bootcamp">Bootcamp</SelectItem>
                                        <SelectItem value="design-sprint">Design Sprint</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="event-tags">Tags</Label>
                                <Input id="event-tags" placeholder="e.g. Summer, Beginner (comma-separated)" type="text" />
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Separate tags with a comma.</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end items-center gap-4 pt-4">
                        <Button variant="outline" className="text-accent-2 border-accent-2/50 hover:bg-accent-2/10 hover:text-accent-2" type="button">
                            <span>Cancel</span>
                        </Button>
                        <Button className="bg-accent-1 text-primary gap-2 text-sm font-bold hover:opacity-90 transition-opacity" type="submit">
                            <span className="material-symbols-outlined fill text-lg">add_circle</span>
                            <span className="truncate">Create Event</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
