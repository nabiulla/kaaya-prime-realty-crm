import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createBlog,
	deleteBlog,
	getAllBlogs,
	searchBlogsByTitle,
	updateBlog,
	UpdateBlogPayload,
} from "@/api/blogs.api";

/* -------------------------------------------------------------------------- */
/* GET ALL BLOGS                                                              */
/* -------------------------------------------------------------------------- */

export const useBlogs = () => {
	return useQuery({
		queryKey: ["blogs"],
		queryFn: getAllBlogs,
		select: (res) => res.data,
	});
};

/* -------------------------------------------------------------------------- */
/* SEARCH BLOGS                                                               */
/* -------------------------------------------------------------------------- */

export const useSearchBlogs = (title: string) => {
	return useQuery({
		queryKey: ["blogs", "search", title],
		queryFn: () => searchBlogsByTitle(title),
		enabled: title.trim().length > 0,
		staleTime: 1000 * 30,
		select: (res) => res.data,
	});
};

/* -------------------------------------------------------------------------- */
/* SEARCH BLOGS                                                               */
/* -------------------------------------------------------------------------- */

export const useCreateBlog = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createBlog,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["blogs"] });
		},
	});
};

/* -------------------------------------------------------------------------- */
/* UPDATE BLOGS                                                               */
/* -------------------------------------------------------------------------- */

export const useUpdateBlog = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (params: { id: string; payload: UpdateBlogPayload }) =>
			updateBlog(params.id, params.payload),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["blogs"] });
		},
	});
};


/* -------------------------------------------------------------------------- */
/* DELETE BLOGS                                                               */
/* -------------------------------------------------------------------------- */

export const useDeleteBlog = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: string) => deleteBlog(id),

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["blogs"] });
		},
	});
};