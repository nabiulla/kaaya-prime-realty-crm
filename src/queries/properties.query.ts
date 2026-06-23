import { createProperty, getProperties } from "@/api/properties.api";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useProperties = () => {
	return useQuery({
		queryKey: ["properties"],
		queryFn: getProperties,
	});
};

export const useCreateProperty = () => {
	return useMutation({
		mutationFn: (payload: FormData) => createProperty(payload),
	});
};
