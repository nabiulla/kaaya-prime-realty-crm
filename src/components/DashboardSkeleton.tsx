"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/Card";

import React from "react";

const Skeleton = ({
	className = "",
	...props
}: React.HTMLAttributes<HTMLDivElement>) => (
	<div
		className={`animate-pulse rounded-md bg-[#DBD6AC]/10 ${className}`}
		{...props}
	/>
);

export default function DashboardSkeleton() {
	return (
		<div className="space-y-8 pb-12 max-w-7xl mx-auto">
			{/* Header */}
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DBD6AC]/10 pb-6">
				<div className="space-y-3">
					<Skeleton className="h-10 w-80" />
					<Skeleton className="h-4 w-64" />
				</div>

				<Skeleton className="h-10 w-36 rounded-lg" />
			</div>

			{/* KPI Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
				{Array.from({ length: 4 }).map((_, i) => (
					<Card
						key={i}
						className="bg-black/20 border-[#DBD6AC]/10 overflow-hidden"
					>
						<CardContent className="p-6">
							<div className="flex justify-between items-start mb-5">
								<Skeleton className="h-12 w-12 rounded-xl" />
								<Skeleton className="h-6 w-16 rounded-full" />
							</div>

							<Skeleton className="h-10 w-24 mb-3" />
							<Skeleton className="h-3 w-28 mb-4" />
							<Skeleton className="h-px w-full bg-[#DBD6AC]/10 mb-3" />
							<Skeleton className="h-3 w-40" />
						</CardContent>
					</Card>
				))}
			</div>

			{/* Analytics */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Content Distribution */}
				<Card className="lg:col-span-2 bg-black/20 border-[#DBD6AC]/10">
					<CardHeader>
						<Skeleton className="h-6 w-44" />
					</CardHeader>

					<CardContent className="space-y-8 pt-4">
						{Array.from({ length: 3 }).map((_, i) => (
							<div key={i} className="space-y-3">
								<div className="flex justify-between">
									<Skeleton className="h-4 w-28" />
									<Skeleton className="h-4 w-24" />
								</div>

								<Skeleton className="h-2 w-full rounded-full" />
							</div>
						))}
					</CardContent>
				</Card>

				{/* Lead Sources */}
				<Card className="bg-black/20 border-[#DBD6AC]/10">
					<CardHeader>
						<Skeleton className="h-6 w-32" />
					</CardHeader>

					<CardContent className="space-y-6">
						<Skeleton className="h-4 w-full rounded-full" />

						<div className="space-y-4">
							{Array.from({ length: 3 }).map((_, i) => (
								<div
									key={i}
									className="flex justify-between items-center"
								>
									<div className="flex items-center gap-3">
										<Skeleton className="h-3 w-3 rounded-sm" />
										<Skeleton className="h-4 w-28" />
									</div>

									<div className="flex gap-3">
										<Skeleton className="h-4 w-6" />
										<Skeleton className="h-4 w-8" />
									</div>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Bottom Section */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Leads */}
				<div className="lg:col-span-2 space-y-4">
					<div className="flex justify-between items-center">
						<div className="space-y-2">
							<Skeleton className="h-7 w-52" />
							<Skeleton className="h-4 w-36" />
						</div>

						<Skeleton className="h-9 w-28 rounded-lg" />
					</div>

					{Array.from({ length: 4 }).map((_, i) => (
						<Card
							key={i}
							className="bg-black/20 border-[#DBD6AC]/10"
						>
							<CardContent className="p-5">
								<div className="flex justify-between gap-6">
									<div className="flex-1">
										<div className="flex gap-4">
											<Skeleton className="h-10 w-10 rounded-full" />

											<div className="flex-1 space-y-2">
												<Skeleton className="h-5 w-36" />
												<Skeleton className="h-3 w-56" />
											</div>
										</div>

										<div className="mt-5 ml-14 space-y-2">
											<Skeleton className="h-4 w-full" />
											<Skeleton className="h-4 w-4/5" />
										</div>
									</div>

									<div className="space-y-3 flex flex-col items-end">
										<Skeleton className="h-6 w-28 rounded-full" />
										<Skeleton className="h-4 w-24" />
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>

				{/* Timeline */}
				<div className="space-y-6 mt-2 lg:mt-[3.5rem]">
					<Card className="bg-black/20 border-[#DBD6AC]/10">
						<CardHeader>
							<Skeleton className="h-5 w-32" />
						</CardHeader>

						<CardContent>
							<div className="h-[140px] flex items-end justify-between gap-3">
								{Array.from({ length: 7 }).map((_, i) => (
									<div
										key={i}
										className="flex-1 flex flex-col items-center gap-2"
									>
										<Skeleton
											className="w-full max-w-[22px] rounded-t-sm"
											style={{
												height: `${40 + (i % 4) * 15}px`,
											}}
										/>
										<Skeleton className="h-3 w-8" />
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
