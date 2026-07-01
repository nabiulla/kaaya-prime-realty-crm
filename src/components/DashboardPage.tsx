"use client";

import React, { useMemo } from "react";
import {
	Users,
	Home,
	FileText,
	Magnet,
	ArrowUpRight,
	Loader2,
	Clock,
	User,
	MessageSquare,
	Tag,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { useDashboard } from "@/queries/dashboard.query";
import { DashboardLead } from "@/api/dashboard.api";
import Link from "next/link";
import DashboardSkeleton from "./DashboardSkeleton";

interface StatCardProps {
	title: string;
	value: string | number;
	icon: React.ElementType;
	trend?: string;
	subtitle?: string;
}

export default function DashboardPage() {
	const { data, isLoading, isError } = useDashboard();

	// Fallback to 0 if data isn't available
	const dashboardStats = data || {
		totalUsers: 0,
		totalBlogs: 0,
		publishedBlogs: 0,
		draftBlogs: 0,
		totalProperties: 0,
		totalReports: 0,
		publishedReports: 0,
		totalLandingPages: 0,
		publishedLandingPages: 0,
		totalLeads: 0,
		todayLeads: 0,
		monthlyLeads: 0,
		leads: [],
	};

	// --- Tailwind Native Chart Data Processing ---

	// 1. Lead Source Distribution (For segmented bar chart)
	const sourceStats = useMemo(() => {
		const total = dashboardStats.leads.length || 1;
		const popup = dashboardStats.leads.filter(
			(lead: DashboardLead) => lead.source === "advisory_popup",
		).length;

		const page = dashboardStats.leads.filter(
			(lead: DashboardLead) => lead.source === "/advisory",
		).length;
		const other = dashboardStats.leads.length - popup - page;

		return {
			popup: { count: popup, pct: (popup / total) * 100 },
			page: { count: page, pct: (page / total) * 100 },
			other: { count: other, pct: (other / total) * 100 },
		};
	}, [dashboardStats.leads]);

	// 2. Timeline Activity (Last 5 days for CSS vertical bar chart)
	const timelineStats = useMemo(() => {
		const days: Record<string, number> = {};
		dashboardStats.leads.forEach((lead: DashboardLead) => {
			const date = new Date(lead.createdAt).toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
			});
			days[date] = (days[date] || 0) + 1;
		});

		// Convert to array and get max for scaling heights
		const timelineArray = Object.entries(days)
			.map(([date, count]) => ({ date, count }))
			.slice(0, 7)
			.reverse();
		const maxCount = Math.max(...timelineArray.map((t) => t.count), 1); // Avoid division by zero

		return timelineArray.map((t) => ({
			...t,
			heightPct: (t.count / maxCount) * 100,
		}));
	}, [dashboardStats.leads]);

	// --- Helpers ---
	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const getSourceStyles = (source: string) => {
		switch (source) {
			case "advisory_popup":
				return "bg-purple-500/10 text-purple-400 border-purple-500/20";
			case "/advisory":
				return "bg-blue-500/10 text-blue-400 border-blue-500/20";
			default:
				return "bg-[#DBD6AC]/10 text-[#DBD6AC]/60 border-[#DBD6AC]/20";
		}
	};

	const getSourceDisplay = (source: string) => {
		if (source === "advisory_popup") return "Advisory Popup";
		if (source === "/advisory") return "Advisory Page";
		return source || "Direct";
	};

	if (isLoading) {
		return <DashboardSkeleton />;
	}

	if (isError) {
		return (
			<div className="flex h-[60vh] items-center justify-center text-red-400 font-medium">
				Failed to load dashboard data. Please try again.
			</div>
		);
	}

	return (
		<div className="space-y-8 pb-12 max-w-7xl mx-auto">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DBD6AC]/10 pb-6">
				<div>
					<h1 className="font-cormorant text-4xl italic text-[#DBD6AC] mb-2 flex items-center gap-3">
						<Magnet className="h-8 w-8 text-[#DBD6AC]" />
						Marketing Intelligence
					</h1>
					<p className="text-[#DBD6AC]/50 text-sm font-light tracking-wide italic pl-11">
						&quot;Precision in every interaction. Track, Measure,
						Lead.&quot;
					</p>
				</div>
				{/* <div className="flex gap-3">
					<Button
						variant="outline"
						className="border-[#DBD6AC]/20 text-[#DBD6AC] hover:bg-[#DBD6AC]/10"
					>
						Export Report
					</Button>
				</div> */}
			</div>

			{/* KPI Cards Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
				<StatCard
					title="Total Leads"
					value={dashboardStats.totalLeads.toLocaleString()}
					icon={Magnet}
					trend="Active"
					subtitle={`${dashboardStats.todayLeads} Today • ${dashboardStats.monthlyLeads} This Month`}
				/>
				<StatCard
					title="Total Users"
					value={dashboardStats.totalUsers.toLocaleString()}
					icon={Users}
					subtitle="Registered accounts"
				/>
				<StatCard
					title="Total Properties"
					value={dashboardStats.totalProperties.toLocaleString()}
					icon={Home}
					subtitle="Active property listings"
				/>
				<StatCard
					title="Total Content"
					value={(
						dashboardStats.totalBlogs +
						dashboardStats.totalReports +
						dashboardStats.totalLandingPages
					).toLocaleString()}
					icon={FileText}
					subtitle={`${dashboardStats.publishedBlogs} Blogs • ${dashboardStats.publishedReports} Reports`}
				/>
			</div>

			{/* Visual Analytics Row (Pure Tailwind) */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Content Distribution */}
				<Card className="lg:col-span-2 border-[#DBD6AC]/10 bg-black/20 backdrop-blur-sm">
					<CardHeader className="pb-2">
						<h3 className="text-lg font-medium text-[#DBD6AC] flex items-center gap-2">
							<FileText className="w-4 h-4 text-[#DBD6AC]/50" />
							Content Distribution
						</h3>
					</CardHeader>
					<CardContent className="space-y-6 pt-4">
						<ContentProgressBar
							label="Blogs"
							published={dashboardStats.publishedBlogs}
							total={dashboardStats.totalBlogs}
							colorClass="bg-blue-500/80"
						/>

						<ContentProgressBar
							label="Reports"
							published={dashboardStats.publishedReports}
							total={dashboardStats.totalReports}
							colorClass="bg-emerald-500/80"
						/>

						<ContentProgressBar
							label="Landing Pages"
							published={dashboardStats.publishedLandingPages}
							total={dashboardStats.totalLandingPages}
							colorClass="bg-amber-500/80"
						/>
					</CardContent>
				</Card>

				{/* Lead Sources Analytics */}
				<Card className="border-[#DBD6AC]/10 bg-black/20 backdrop-blur-sm">
					<CardHeader className="pb-2">
						<h3 className="text-lg font-medium text-[#DBD6AC] flex items-center gap-2">
							<Tag className="w-4 h-4 text-[#DBD6AC]/50" />
							Lead Sources
						</h3>
					</CardHeader>
					<CardContent className="pt-4 flex flex-col justify-between h-[80%]">
						{/* Custom Segmented Bar */}
						<div className="w-full h-4 rounded-full flex overflow-hidden bg-[#DBD6AC]/5 mb-6">
							{sourceStats.popup.pct > 0 && (
								<div
									style={{
										width: `${sourceStats.popup.pct}%`,
									}}
									className="bg-purple-500 hover:opacity-80 transition-opacity"
									title="Popup"
								/>
							)}
							{sourceStats.page.pct > 0 && (
								<div
									style={{
										width: `${sourceStats.page.pct}%`,
									}}
									className="bg-blue-500 hover:opacity-80 transition-opacity"
									title="Page"
								/>
							)}
							{sourceStats.other.pct > 0 && (
								<div
									style={{
										width: `${sourceStats.other.pct}%`,
									}}
									className="bg-[#DBD6AC] hover:opacity-80 transition-opacity"
									title="Other"
								/>
							)}
						</div>

						{/* Legend */}
						<div className="space-y-4 flex-1">
							<LegendItem
								color="bg-purple-500"
								label="Advisory Popup"
								count={sourceStats.popup.count}
								pct={sourceStats.popup.pct}
							/>
							<LegendItem
								color="bg-blue-500"
								label="Advisory Page"
								count={sourceStats.page.count}
								pct={sourceStats.page.pct}
							/>
							{sourceStats.other.count > 0 && (
								<LegendItem
									color="bg-[#DBD6AC]"
									label="Other Sources"
									count={sourceStats.other.count}
									pct={sourceStats.other.pct}
								/>
							)}
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Bottom Row: Recent Leads & CSS Timeline */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Recent Leads Feed */}
				<div className="lg:col-span-2 space-y-4">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="font-cormorant text-2xl italic text-[#DBD6AC]">
								Incoming Leads
							</h2>
							<p className="text-[#DBD6AC]/50 text-sm font-light tracking-wide">
								Latest {dashboardStats.leads.length} prospect
								{dashboardStats.leads.length !== 1 ? "s" : ""}
							</p>
						</div>
						<Link href="/leads">
							<Button
								variant="ghost"
								className="text-xs text-[#DBD6AC] hover:bg-[#DBD6AC]/10 border border-transparent hover:border-[#DBD6AC]/20"
							>
								View All Leads
							</Button>
						</Link>
					</div>

					<div className="grid gap-3">
						{dashboardStats.leads.length > 0 ? (
							dashboardStats.leads.map((lead: DashboardLead) => (
								<Card
									key={lead._id}
									className="group bg-black/20 border-[#DBD6AC]/10 hover:border-[#DBD6AC]/30 hover:bg-[#DBD6AC]/5 transition-all duration-300"
								>
									<CardContent className="p-5">
										<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
											{/* Lead Info */}
											<div className="flex-1 space-y-3">
												<div className="flex items-start gap-4">
													<div className="p-2.5 rounded-full bg-[#DBD6AC]/10 border border-[#DBD6AC]/20">
														<User className="h-5 w-5 text-[#DBD6AC]" />
													</div>
													<div className="flex-1 min-w-0">
														<h3 className="text-base font-medium text-[#DBD6AC] truncate">
															{lead.name}
														</h3>
														<div className="flex flex-wrap items-center gap-3 mt-1">
															<a
																href={`mailto:${lead.email}`}
																className="text-xs text-[#DBD6AC]/60 hover:text-[#DBD6AC] transition-colors"
															>
																{lead.email}
															</a>
															<span className="text-[#DBD6AC]/20 text-[10px]">
																●
															</span>
															<a
																href={`tel:${lead.phone}`}
																className="text-xs text-[#DBD6AC]/60 hover:text-[#DBD6AC] transition-colors"
															>
																{lead.phone}
															</a>
														</div>
													</div>
												</div>

												{/* Message Bubble */}
												<div className="flex items-start gap-2 pl-[3.25rem]">
													<MessageSquare className="h-4 w-4 text-[#DBD6AC]/30 mt-0.5 flex-shrink-0" />
													<p className="text-sm text-[#DBD6AC]/70 italic line-clamp-2 bg-black/40 p-2.5 rounded-md border border-[#DBD6AC]/5 w-full">
														&quot;{lead.message}
														&quot;
													</p>
												</div>
											</div>

											{/* Meta Info */}
											<div className="flex flex-row lg:flex-col justify-between items-center lg:items-end gap-3 min-w-[140px]">
												<span
													className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${getSourceStyles(lead.source)}`}
												>
													{getSourceDisplay(
														lead.source,
													)}
												</span>
												<div className="flex items-center gap-1.5 text-xs text-[#DBD6AC]/40">
													<Clock className="h-3.5 w-3.5" />
													<span>
														{formatDate(
															lead.createdAt,
														)}
													</span>
												</div>
											</div>
										</div>
									</CardContent>
								</Card>
							))
						) : (
							<Card className="border-[#DBD6AC]/10 bg-black/20">
								<CardContent className="p-12 text-center">
									<Magnet className="h-10 w-10 text-[#DBD6AC]/20 mx-auto mb-4" />
									<p className="text-base text-[#DBD6AC]/60 font-medium">
										No leads captured yet
									</p>
									<p className="text-sm text-[#DBD6AC]/40 mt-1">
										Your incoming form submissions will
										appear here.
									</p>
								</CardContent>
							</Card>
						)}
					</div>
				</div>

				{/* CSS Mini-charts Column */}
				<div className="space-y-6 mt-2 lg:mt-[3.5rem]">
					{/* CSS Bar Chart for Timeline */}
					<Card className="border-[#DBD6AC]/10 bg-black/20 backdrop-blur-sm">
						<CardHeader className="pb-4">
							<h3 className="text-sm font-medium text-[#DBD6AC]/60 uppercase tracking-wider">
								Lead Activity
							</h3>
						</CardHeader>
						<CardContent>
							<div className="h-[120px] w-full flex items-end justify-between gap-2 border-b border-[#DBD6AC]/10 pb-2">
								{timelineStats.length > 0 ? (
									timelineStats.map((item, i) => (
										<div
											key={i}
											className="flex flex-col items-center flex-1 gap-2 group"
										>
											<div className="w-full flex justify-center items-end h-[80px]">
												<div
													style={{
														height: `${item.heightPct}%`,
													}}
													className="w-full max-w-[24px] bg-[#DBD6AC]/30 group-hover:bg-[#DBD6AC]/60 rounded-t-sm transition-all duration-300 relative"
												>
													{/* Tooltip on hover */}
													<span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-black font-bold bg-[#DBD6AC] px-1.5 py-0.5 rounded transition-opacity">
														{item.count}
													</span>
												</div>
											</div>
											<span className="text-[10px] text-[#DBD6AC]/40">
												{item.date}
											</span>
										</div>
									))
								) : (
									<div className="w-full h-full flex items-center justify-center text-[#DBD6AC]/30 text-sm">
										Not enough data
									</div>
								)}
							</div>
						</CardContent>
					</Card>

					{/* Quick Action / Status Card */}
					{/* <Card className="border-[#DBD6AC]/10 bg-gradient-to-br from-[#DBD6AC]/10 to-transparent">
						<CardContent className="p-6">
							<h3 className="text-lg font-medium text-[#DBD6AC] mb-2 flex items-center gap-2">
								<ArrowUpRight className="h-5 w-5" />
								Campaign Status
							</h3>
							<p className="text-sm text-[#DBD6AC]/60 mb-6 leading-relaxed">
								Your advisory popup is currently your top
								performing lead capture channel this month.
							</p>
							<Button className="w-full bg-[#DBD6AC] text-black hover:bg-[#DBD6AC]/90 transition-colors">
								Review Campaigns
							</Button>
						</CardContent>
					</Card> */}
				</div>
			</div>
		</div>
	);
}

// --- Local UI Sub-components ---

function StatCard({
	title,
	value,
	icon: Icon,
	trend,
	subtitle,
}: StatCardProps) {
	return (
		<Card className="group bg-black/20 border-[#DBD6AC]/10 hover:border-[#DBD6AC]/30 transition-all duration-300 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-br from-[#DBD6AC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
			<CardContent className="p-6 relative z-10">
				<div className="flex justify-between items-start mb-4">
					<div className="p-2.5 rounded-xl bg-[#DBD6AC]/10 text-[#DBD6AC] group-hover:bg-[#DBD6AC] group-hover:text-black transition-colors duration-300">
						<Icon size={22} strokeWidth={1.5} />
					</div>
					{trend && (
						<div className="flex items-center gap-1 text-[10px] text-[#DBD6AC] font-medium bg-[#DBD6AC]/10 px-2 py-1 rounded-full border border-[#DBD6AC]/20">
							{trend}
						</div>
					)}
				</div>
				<div className="space-y-1">
					<h2 className="text-3xl font-light tracking-tight text-[#DBD6AC]">
						{value}
					</h2>
					<p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#DBD6AC]/50">
						{title}
					</p>
				</div>
				{subtitle && (
					<p className="text-xs text-[#DBD6AC]/40 mt-3 border-t border-[#DBD6AC]/10 pt-3">
						{subtitle}
					</p>
				)}
			</CardContent>
		</Card>
	);
}

function ContentProgressBar({
	label,
	published,
	total,
	colorClass,
}: {
	label: string;
	published: number;
	total: number;
	colorClass: string;
}) {
	const pct = total > 0 ? (published / total) * 100 : 0;

	return (
		<div className="space-y-2">
			<div className="flex justify-between text-sm">
				<span className="text-[#DBD6AC]/80 font-medium">{label}</span>
				<span className="text-[#DBD6AC]/50 text-xs">
					{published}{" "}
					<span className="text-[#DBD6AC]/30">
						/ {total} published
					</span>
				</span>
			</div>
			<div className="h-2 w-full bg-[#DBD6AC]/5 rounded-full overflow-hidden flex">
				<div
					className={`h-full ${colorClass} rounded-full transition-all duration-500`}
					style={{ width: `${pct}%` }}
				/>
			</div>
		</div>
	);
}

function LegendItem({
	color,
	label,
	count,
	pct,
}: {
	color: string;
	label: string;
	count: number;
	pct: number;
}) {
	return (
		<div className="flex items-center justify-between text-sm">
			<div className="flex items-center gap-3">
				<div className={`w-3 h-3 rounded-sm ${color}`} />
				<span className="text-[#DBD6AC]/80">{label}</span>
			</div>
			<div className="flex items-center gap-3">
				<span className="text-[#DBD6AC] font-medium">{count}</span>
				<span className="text-[#DBD6AC]/30 text-xs w-10 text-right">
					{Math.round(pct)}%
				</span>
			</div>
		</div>
	);
}
