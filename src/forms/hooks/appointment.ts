import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useForm, useWatch } from "react-hook-form";
import z from "zod";

import { useCreateAppointment } from "@/api/hooks/appointments";
import { authClient } from "@/lib/auth-client";

import { createAppointmentSchema } from "../schemas/appointment";

interface UseCreateAppointmentFormProps {
  onSuccess?: () => void;
}

export const useCreateAppointmentForm = ({
  onSuccess,
}: UseCreateAppointmentFormProps = {}) => {
  const {
    mutateAsync: createAppointment,
    isPending: createAppointmentIsLoading,
  } = useCreateAppointment();
  const { data: session } = authClient.useSession();

  const form = useForm<z.infer<typeof createAppointmentSchema>>({
    resolver: zodResolver(createAppointmentSchema),
    defaultValues: {
      date: format(new Date(), "yyyy-MM-dd"),
      hour: "",
      barberId: "",
      serviceId: "",
    },
  });

  const selectedDateString = useWatch({
    control: form.control,
    name: "date",
  });

  const selectedHour = useWatch({
    control: form.control,
    name: "hour",
  });

  async function onSubmit(data: z.infer<typeof createAppointmentSchema>) {
    if (!session?.user?.id) {
      console.error("Usuário não está logado!");
      return;
    }

    const payload = {
      ...data,
      userId: session?.user.id,
      status: "PENDING",
    };
    await createAppointment(payload);
    if (onSuccess) {
      onSuccess();
    }
  }

  return {
    form,
    onSubmit,
    createAppointmentIsLoading,
    selectedDateString,
    selectedHour,
  };
};
