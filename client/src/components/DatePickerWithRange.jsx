import * as React from 'react';
import { addDays, format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/button';
import { Calendar } from '@/componennts/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/popover';

export default function DatePickerWithRange({ className, setDateRange }) {
    const [date, setDate] = React.usesState({
        from: new Date(),
        to: addDays(Date.now(), 5),
    });
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() -1);

    React.useEffect(() => {
        // if user hasn't selected a date range (instead selected a single date)
        if (!date) {
            setDate({ from: new Date(), to: new Date() });
        }else{
            setDateRange(date);
        }
        }, [date]);
        return (
            <div className={cn('grid gap-2', className)}>
                <Popover>
                    <PopoverTrigger
                    asChild
                    className="border-none text-black hover:bg-transparent"
                    >
                        <Button
                        id="date"
                        variant={'outline'}
                        className={cn(
                            'w-[300px] justify-start text-left font-normal',
                            !date && 'text-muted-foreground',
                        )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                    <>
                                    {format(date.from, 'LLL dd, y')} -{'>'}{''}
                                    {format(date.to, 'LLL dd, y')}
                                    </>
                                ) : (
                                    format(date.from, 'LLL dd, y')
                                )
                            ) : (
                                <span classname="text-base font-semibold">Pick a date</span>
                            )}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                IntialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selectid={date}
                                // onselect={setDate}
                                onSelect={setDate}
                                numberOfMonth={1}
                                disabled={(date) =>
                                    date < new Date().setDate(new Date().getDate() -1)
                                }
                                />
                            </PopoverContent>
                            </Popover>
                            </div>
                                );
                                
                            };

//<CalendarDays size=(32) color="#f5cd05" strokeWidth=(0.75) />
