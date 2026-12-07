import { format } from "date-fns";
import { Controller, type UseFormReturn } from "react-hook-form";

import type { AppointmentFormValues } from "@/types/barber";

import { Calendar } from "./ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface DateSelectorCardProps {
  form: UseFormReturn<AppointmentFormValues>;
  selectedDate?: Date;
}

export function DateSelectorCard({
  form,
  selectedDate,
}: DateSelectorCardProps) {
  return (
    <Card className="flex h-full w-full flex-col justify-between">
      <CardHeader>
        <CardTitle>Selecione a data</CardTitle>
        <CardDescription>Dias disponíveis para atendimento.</CardDescription>
      </CardHeader>
      <CardContent className="h-full">
        <Controller
          control={form.control}
          name="date"
          render={({ field, fieldState }) => (
            <div className="h-full w-full">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(newDate) => {
                  if (newDate) {
                    field.onChange(format(newDate, "yyyy-MM-dd"));
                    form.setValue("hour", "");
                  }
                }}
                required
                disabled={{ before: new Date() }}
                className="w-full rounded-lg border"
              />
              {fieldState.error && (
                <span className="text-sm text-red-500">
                  {fieldState.error.message}
                </span>
              )}
            </div>
          )}
        />
      </CardContent>
    </Card>
  );
}
