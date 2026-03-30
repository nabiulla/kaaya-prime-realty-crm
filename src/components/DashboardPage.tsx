"use client";

import React from "react";
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from "recharts";
import {
	Globe,
	MousePointer2,
	ClipboardCheck,
	ArrowUpRight,
	Filter,
	Download,
} from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";

// Types for our data structures
interface TrafficData {
	name: string;
	ga4: number;
	meta: number;
}

interface FunnelStep {
	stage: string;
	count: number;
	color: string;
}

interface StatCardProps {
	title: string;
	value: string;
	icon: React.ElementType;
	trend: string;
}

// Mock Data with explicit types
const mainTrafficData: TrafficData[] = [
	{ name: "Mon", ga4: 4200, meta: 2100 },
	{ name: "Tue", ga4: 3800, meta: 1800 },
	{ name: "Wed", ga4: 5100, meta: 4200 },
	{ name: "Thu", ga4: 4800, meta: 3100 },
	{ name: "Fri", ga4: 6200, meta: 4800 },
	{ name: "Sat", ga4: 3500, meta: 2400 },
	{ name: "Sun", ga4: 3900, meta: 2900 },
];

const funnelData: FunnelStep[] = [
	{ stage: "Page Views", count: 12400, color: "#DBD6AC33" },
	{ stage: "CTA Clicks", count: 4200, color: "#DBD6AC66" },
	{ stage: "Form Submits", count: 890, color: "#DBD6AC" },
];

export default function DashboardPage() {
	return (
		<div className="space-y-8 pb-12">
			{/* Header Section */}
			<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
				<div>
					<h1 className="font-cormorant text-4xl italic text-[#DBD6AC] mb-2">
						Marketing Intelligence
					</h1>
					<p className="text-[#DBD6AC]/50 text-sm font-light tracking-wide italic">
						&quot;Precision in every interaction. Track, Measure,
						Lead.&quot;
					</p>
				</div>
				<div className="flex items-center gap-3">
					<Button
						variant="outline"
						size="sm"
						className="flex items-center gap-2"
					>
						<Filter size={14} /> Filter
					</Button>
					<Button
						variant="primary"
						size="sm"
						className="flex items-center gap-2"
					>
						<Download size={14} /> Export Report
					</Button>
				</div>
			</div>

			{/* KPI Cards Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<StatCard
					title="GA4 Visitors"
					value="12,402"
					icon={Globe}
					trend="+12%"
				/>
				<StatCard
					title="Meta Ad Clicks"
					value="4,281"
					icon={FaFacebookF}
					trend="+24%"
				/>
				<StatCard
					title="CTA Interactions"
					value="1,402"
					icon={MousePointer2}
					trend="+8%"
				/>
				<StatCard
					title="Lead Conversion"
					value="7.18%"
					icon={ClipboardCheck}
					trend="+2%"
				/>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Main Traffic Graph */}
				<Card className="lg:col-span-2">
					<CardHeader className="flex flex-row items-center justify-between">
						<div className="space-y-1">
							<h3 className="font-cormorant text-xl italic text-[#DBD6AC]">
								Traffic Acquisition
							</h3>
							<p className="text-[10px] text-[#DBD6AC]/40 uppercase tracking-widest">
								GA4 vs Meta Pixel
							</p>
						</div>
						<div className="flex gap-4">
							<div className="flex items-center gap-2 text-[10px] text-[#DBD6AC]/60">
								<span className="w-2 h-2 rounded-full bg-[#DBD6AC]" />{" "}
								Google
							</div>
							<div className="flex items-center gap-2 text-[10px] text-[#DBD6AC]/60">
								<span className="w-2 h-2 rounded-full bg-blue-500" />{" "}
								Meta
							</div>
						</div>
					</CardHeader>
					<CardContent className="h-[350px]">
						<ResponsiveContainer width="100%" height="100%">
							<AreaChart data={mainTrafficData}>
								<defs>
									<linearGradient
										id="colorGa4"
										x1="0"
										y1="0"
										x2="0"
										y2="1"
									>
										<stop
											offset="5%"
											stopColor="#DBD6AC"
											stopOpacity={0.3}
										/>
										<stop
											offset="95%"
											stopColor="#DBD6AC"
											stopOpacity={0}
										/>
									</linearGradient>
								</defs>
								<CartesianGrid
									strokeDasharray="3 3"
									stroke="#DBD6AC08"
									vertical={false}
								/>
								<XAxis
									dataKey="name"
									stroke="#DBD6AC33"
									fontSize={10}
									tickLine={false}
									axisLine={false}
								/>
								<YAxis
									stroke="#DBD6AC33"
									fontSize={10}
									tickLine={false}
									axisLine={false}
								/>
								<Tooltip
									contentStyle={{
										backgroundColor: "#1A2E2D",
										border: "1px solid #DBD6AC22",
										borderRadius: "8px",
									}}
									itemStyle={{ color: "#DBD6AC" }}
								/>
								<Area
									type="monotone"
									dataKey="ga4"
									stroke="#DBD6AC"
									strokeWidth={2}
									fill="url(#colorGa4)"
								/>
								<Area
									type="monotone"
									dataKey="meta"
									stroke="#3b82f6"
									strokeWidth={2}
									fill="transparent"
								/>
							</AreaChart>
						</ResponsiveContainer>
					</CardContent>
				</Card>

				{/* Funnel Card */}
				<Card>
					<CardHeader>
						<h3 className="font-cormorant text-xl italic text-[#DBD6AC]">
							Conversion Funnel
						</h3>
						<p className="text-[10px] text-[#DBD6AC]/40 uppercase tracking-widest">
							User Journey Drop-off
						</p>
					</CardHeader>
					<CardContent className="space-y-8">
						{funnelData.map((item, idx) => (
							<div key={item.stage} className="relative">
								<div className="flex justify-between items-end mb-2">
									<span className="text-[10px] uppercase tracking-widest text-[#DBD6AC]/60">
										{item.stage}
									</span>
									<span className="text-lg font-medium text-[#DBD6AC]">
										{item.count.toLocaleString()}
									</span>
								</div>
								<div className="h-2 w-full bg-[#DBD6AC]/5 rounded-full overflow-hidden">
									<div
										className="h-full transition-all duration-1000"
										style={{
											width: `${(item.count / funnelData[0].count) * 100}%`,
											backgroundColor: item.color,
										}}
									/>
								</div>
								{idx < funnelData.length - 1 && (
									<div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-[#DBD6AC]/20">
										↓{" "}
										{Math.round(
											(funnelData[idx + 1].count /
												item.count) *
												100,
										)}
										% Conversion
									</div>
								)}
							</div>
						))}

						<div className="mt-12 p-4 rounded-lg bg-[#DBD6AC]/5 border border-[#DBD6AC]/10 text-center">
							<p className="text-[10px] text-[#DBD6AC]/40 uppercase mb-1">
								Marketing ROI
							</p>
							<p className="text-2xl font-semibold text-[#DBD6AC]">
								High Efficiency
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

// Type-safe StatCard component
function StatCard({ title, value, icon: Icon, trend }: StatCardProps) {
	return (
		<Card className="group">
			<CardContent className="p-6">
				<div className="flex justify-between items-start mb-4">
					<div className="p-2 rounded-lg bg-[#DBD6AC]/10 text-[#DBD6AC]">
						<Icon size={20} />
					</div>
					<div className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium bg-emerald-400/10 px-2 py-0.5 rounded-full">
						{trend} <ArrowUpRight size={10} />
					</div>
				</div>
				<p className="text-[10px] uppercase tracking-[0.2em] text-[#DBD6AC]/40 mb-1">
					{title}
				</p>
				<h2 className="text-3xl font-medium tracking-tight text-[#DBD6AC]">
					{value}
				</h2>
			</CardContent>
		</Card>
	);
}
