import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
      message,
    }: {
      name: string;
      email: string;
      phone: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContact(name, email, phone, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-submissions"] });
    },
  });
}

export function useSubmitConsultation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      phone,
      preferredDateTime,
      serviceType,
    }: {
      name: string;
      phone: string;
      preferredDateTime: string;
      serviceType: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitConsultation(
        name,
        phone,
        preferredDateTime,
        serviceType,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["consultation-requests"] });
    },
  });
}
