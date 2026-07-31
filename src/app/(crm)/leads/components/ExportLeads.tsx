"use client";

import { useState, useRef, useEffect } from "react";
import { Download, ChevronDown, Check } from "lucide-react";
import { toast } from "sonner";
import { format, startOfMonth, startOfWeek, subMonths } from "date-fns";
import * as XLSX from "xlsx-js-style";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useLeadsByDate } from "@/queries/leads.query";
import { Lead } from "@/api/leads.api";

export const getDateRangeForPeriod = (period: string) => {
	const today = new Date();
	switch (period) {
		case "All":
			return { startDate: "", endDate: "" };
		case "Today":
			return {
				startDate: format(today, "yyyy-MM-dd"),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "This Week":
			return {
				startDate: format(
					startOfWeek(today, { weekStartsOn: 1 }),
					"yyyy-MM-dd",
				),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "This Month":
			return {
				startDate: format(startOfMonth(today), "yyyy-MM-dd"),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "Last 3 Months":
			return {
				startDate: format(
					startOfMonth(subMonths(today, 2)),
					"yyyy-MM-dd",
				),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "Last 6 Months":
			return {
				startDate: format(
					startOfMonth(subMonths(today, 5)),
					"yyyy-MM-dd",
				),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "This Year":
			return {
				startDate: format(
					new Date(today.getFullYear(), 0, 1),
					"yyyy-MM-dd",
				),
				endDate: format(today, "yyyy-MM-dd"),
			};
		case "Custom Range":
			return null;
		default:
			return null;
	}
};

const PERIOD_OPTIONS = [
	"All",
	"Today",
	"This Week",
	"This Month",
	"Last 3 Months",
	"Last 6 Months",
	"This Year",
	"Custom Range",
];

export const ExportLeads = () => {
	const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
	const [exportFormat, setExportFormat] = useState<"Excel" | "PDF">("Excel");
	const [exportPeriod, setExportPeriod] = useState<string>("This Month");
	const [customStartDate, setCustomStartDate] = useState<string>("");
	const [customEndDate, setCustomEndDate] = useState<string>("");
	const [isGenerating, setIsGenerating] = useState(false);

	const exportMenuRef = useRef<HTMLDivElement>(null);
	const exportMutation = useLeadsByDate();

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				exportMenuRef.current &&
				!exportMenuRef.current.contains(event.target as Node)
			) {
				setIsExportMenuOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () =>
			document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const getReportTitle = () => {
		const today = new Date();

		switch (exportPeriod) {
			case "All":
				return "Leads Report - All Time";

			case "Today":
				return `Leads Report - ${format(today, "MMM dd, yyyy")}`;

			case "This Week":
				return `Leads Report - Week of ${format(
					startOfWeek(today, { weekStartsOn: 1 }),
					"MMM dd, yyyy",
				)}`;

			case "This Month":
				return `Leads Report - ${format(today, "MMMM yyyy")}`;

			case "Last 3 Months":
				return `Leads Report - Last 3 Months`;

			case "Last 6 Months":
				return `Leads Report - Last 6 Months`;

			case "This Year":
				return `Leads Report - ${today.getFullYear()}`;

			case "Custom Range":
				return `Leads Report - ${format(
					new Date(customStartDate),
					"MMM dd, yyyy",
				)} to ${format(new Date(customEndDate), "MMM dd, yyyy")}`;

			default:
				return "Leads Report";
		}
	};

	const getReportFilename = () => {
		const today = new Date();

		switch (exportPeriod) {
			case "All":
				return "Leads_Report_All_Time";

			case "Today":
				return `Leads_Report_${format(today, "yyyyMMdd")}`;

			case "This Week":
				return `Leads_Report_Week_of_${format(
					startOfWeek(today, { weekStartsOn: 1 }),
					"yyyyMMdd",
				)}`;

			case "This Month":
				return `Leads_Report_${format(today, "MMMM_yyyy")}`;

			case "Last 3 Months":
				return "Leads_Report_Last_3_Months";

			case "Last 6 Months":
				return "Leads_Report_Last_6_Months";

			case "This Year":
				return `Leads_Report_${today.getFullYear()}`;

			case "Custom Range":
				return `Leads_Report_${format(
					new Date(customStartDate),
					"yyyyMMdd",
				)}_to_${format(new Date(customEndDate), "yyyyMMdd")}`;

			default:
				return "Leads_Report";
		}
	};

	// -------------------------------------------------------------
	// EXCEL EXPORT (Handles all languages natively + Column Widths & Styles)
	// -------------------------------------------------------------
	const generateExcel = (
		leads: Lead[],
		filename: string,
		reportTitle: string,
	) => {
		const formattedData = leads.map((lead) => ({
			Name: lead.name,
			Email: lead.email,
			Phone: lead.phone,
			Message: lead.message,
			Page: lead.source,
			Source: lead.page,
			"Date Submitted": format(new Date(lead.createdAt), "MMM dd, yyyy"),
		}));

		const worksheet = XLSX.utils.json_to_sheet([]);

		XLSX.utils.sheet_add_aoa(
			worksheet,
			[
				[reportTitle],
				[`Generated on: ${format(new Date(), "MMM dd, yyyy")}`],
				[],
			],
			{ origin: "A1" },
		);

		XLSX.utils.sheet_add_json(worksheet, formattedData, {
			origin: "A4",
		});

		worksheet["!merges"] = [
			{ s: { r: 0, c: 0 }, e: { r: 0, c: 6 } },
			{ s: { r: 1, c: 0 }, e: { r: 1, c: 6 } },
		];

		// Define Column Widths (wch = width in characters)
		worksheet["!cols"] = [
			{ wch: 25 }, // A: Name
			{ wch: 35 }, // B: Email
			{ wch: 18 }, // C: Phone
			{ wch: 50 }, // D: Message
			{ wch: 15 }, // E: Source
			{ wch: 20 }, // F: Page
			{ wch: 22 }, // G: Date Submitted
		];

		// --- Apply xlsx-js-style Styling ---

		// 1. Style Title (A1)
		if (worksheet["A1"]) {
			worksheet["A1"].s = {
				font: { bold: true, sz: 16, color: { rgb: "2F4F4D" } },
				alignment: { horizontal: "center", vertical: "center" },
			};
		}

		// 2. Style Subtitle (A2)
		if (worksheet["A2"]) {
			worksheet["A2"].s = {
				font: { italic: true, sz: 11, color: { rgb: "555555" } },
				alignment: { horizontal: "center", vertical: "center" },
			};
		}

		// 3. Style Headers (Row 4) & Data Cells
		const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1:G4");

		for (let R = 3; R <= range.e.r; ++R) {
			for (let C = range.s.c; C <= range.e.c; ++C) {
				const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
				if (!worksheet[cellAddress]) continue;

				// Ensure style object exists
				worksheet[cellAddress].s = worksheet[cellAddress].s || {};

				if (R === 3) {
					// Header Row Styles (Index 3 corresponds to Row 4)
					worksheet[cellAddress].s = {
						font: { bold: true, color: { rgb: "FFFFFF" } },
						fill: { fgColor: { rgb: "2F4F4D" } },
						alignment: { horizontal: "center", vertical: "center" },
						border: {
							top: { style: "thin", color: { rgb: "000000" } },
							bottom: { style: "thin", color: { rgb: "000000" } },
							left: { style: "thin", color: { rgb: "000000" } },
							right: { style: "thin", color: { rgb: "000000" } },
						},
					};
				} else {
					// Data Row Styles (Rows 5 onwards)
					worksheet[cellAddress].s = {
						alignment: { vertical: "top", wrapText: true }, // Enables wrap for long messages
						border: {
							top: { style: "thin", color: { rgb: "E0E0E0" } },
							bottom: { style: "thin", color: { rgb: "E0E0E0" } },
							left: { style: "thin", color: { rgb: "E0E0E0" } },
							right: { style: "thin", color: { rgb: "E0E0E0" } },
						},
					};
				}
			}
		}

		const workbook = XLSX.utils.book_new();
		XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");
		XLSX.writeFile(workbook, `${filename}.xlsx`);
	};

	// -------------------------------------------------------------
	// PDF EXPORT
	// -------------------------------------------------------------
	const generatePDF = async (
		leads: Lead[],
		filename: string,
		reportTitle: string,
	) => {
		const doc = new jsPDF();
		let currentFont = "helvetica";

		try {
			const fontUrl = "/fonts/NotoSansDevanagari-Regular.ttf";
			const response = await fetch(fontUrl);

			if (response.ok) {
				const buffer = await response.arrayBuffer();
				const base64Font = btoa(
					new Uint8Array(buffer).reduce(
						(data, byte) => data + String.fromCharCode(byte),
						"",
					),
				);

				doc.addFileToVFS("CustomUnicodeFont.ttf", base64Font);
				doc.addFont("CustomUnicodeFont.ttf", "UnicodeFont", "normal");
				currentFont = "UnicodeFont";
			}
		} catch (error) {
			console.error("Error loading custom font:", error);
		}

		doc.setFont(currentFont);
		doc.setFontSize(14);
		doc.text(reportTitle, 14, 15);
		doc.setFontSize(10);
		doc.text(`Generated on: ${format(new Date(), "MMM dd, yyyy")}`, 14, 22);

		const tableColumns = ["Name", "Email", "Phone", "Source", "Date"];
		const tableRows = leads.map((lead) => [
			lead.name,
			lead.email,
			lead.phone,
			lead.page,
			format(new Date(lead.createdAt), "MMM dd, yyyy"),
		]);

		autoTable(doc, {
			head: [tableColumns],
			body: tableRows,
			startY: 28,
			styles: {
				font: currentFont,
				fontSize: 8,
			},
			headStyles: {
				fillColor: [47, 79, 77],
				font: "helvetica",
			},
		});

		doc.save(`${filename}.pdf`);
	};

	const handleExport = () => {
		let finalStartDate = "";
		let finalEndDate = "";

		if (exportPeriod === "Custom Range") {
			if (!customStartDate || !customEndDate) {
				toast.error("Please select both start and end dates.");
				return;
			}
			finalStartDate = customStartDate;
			finalEndDate = customEndDate;
		} else {
			const range = getDateRangeForPeriod(exportPeriod);
			if (range) {
				finalStartDate = range.startDate;
				finalEndDate = range.endDate;
			}
		}

		exportMutation.mutate(
			{ startDate: finalStartDate, endDate: finalEndDate },
			{
				onSuccess: async (response) => {
					const leadsToExport = response.data || [];

					if (leadsToExport.length === 0) {
						toast.error(`No leads found for ${exportPeriod}.`);
						return;
					}

					setIsGenerating(true);
					const filename = getReportFilename();

					const reportTitle = getReportTitle();

					try {
						if (exportFormat === "Excel") {
							generateExcel(leadsToExport, filename, reportTitle);
						} else if (exportFormat === "PDF") {
							await generatePDF(
								leadsToExport,
								filename,
								reportTitle,
							);
						}
						toast.success(
							`Successfully exported ${leadsToExport.length} leads!`,
						);
						setIsExportMenuOpen(false);
					} catch (error) {
						toast.error(
							"An error occurred while generating the file.",
						);
						console.error(error);
					} finally {
						setIsGenerating(false);
					}
				},
				onError: () => {
					toast.error(
						"Failed to fetch leads for export. Please try again.",
					);
				},
			},
		);
	};

	const isLoading = exportMutation.isPending || isGenerating;

	return (
		<div className="relative h-full" ref={exportMenuRef}>
			<button
				onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
				className="flex items-center gap-2 px-4 md:px-6 h-full border-l border-[#DBD6AC]/20 hover:bg-[#DBD6AC]/10 transition-colors cursor-pointer"
			>
				<Download size={16} />
				<span className="text-[10px] md:text-xs tracking-widest uppercase hidden md:block">
					Export
				</span>
				<ChevronDown
					size={14}
					className={`transition-transform duration-200 ${isExportMenuOpen ? "rotate-180" : ""}`}
				/>
			</button>

			{isExportMenuOpen && (
				<div className="absolute top-full right-0 mt-0 w-64 bg-[#2F4F4D] border border-[#DBD6AC]/20 shadow-2xl p-4 flex flex-col gap-4 z-50">
					{/* Format Section */}
					<div>
						<h3 className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">
							Format
						</h3>
						<div className="flex flex-col gap-1">
							{["Excel", "PDF"].map((format) => (
								<button
									key={format}
									onClick={() =>
										setExportFormat(
											format as "Excel" | "PDF",
										)
									}
									className="flex items-center justify-between py-1.5 px-2 hover:bg-[#DBD6AC]/10 rounded text-sm transition-colors cursor-pointer"
								>
									<span>{format}</span>
									{exportFormat === format && (
										<Check size={14} />
									)}
								</button>
							))}
						</div>
					</div>

					<div className="h-px bg-[#DBD6AC]/20 w-full" />

					{/* Period Section */}
					<div>
						<h3 className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-2">
							Period
						</h3>
						<div className="flex flex-col gap-1 max-h-48 overflow-y-auto custom-scrollbar">
							{PERIOD_OPTIONS.map((period) => (
								<button
									key={period}
									onClick={() => setExportPeriod(period)}
									className={`text-left py-1.5 px-2 text-sm rounded transition-colors cursor-pointer ${
										exportPeriod === period
											? "bg-[#DBD6AC]/20 font-bold"
											: "hover:bg-[#DBD6AC]/10"
									}`}
								>
									{period}
								</button>
							))}
						</div>
					</div>

					{/* Custom Date Pickers */}
					{exportPeriod === "Custom Range" && (
						<div className="flex flex-col gap-3 p-2 bg-[#DBD6AC]/5 rounded border border-[#DBD6AC]/10">
							<div className="flex flex-col gap-1">
								<label className="text-[10px] uppercase tracking-wider opacity-70">
									Start Date
								</label>
								<input
									type="date"
									value={customStartDate}
									onChange={(e) =>
										setCustomStartDate(e.target.value)
									}
									className="bg-transparent border border-[#DBD6AC]/30 rounded px-2 py-1 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]"
								/>
							</div>
							<div className="flex flex-col gap-1">
								<label className="text-[10px] uppercase tracking-wider opacity-70">
									End Date
								</label>
								<input
									type="date"
									value={customEndDate}
									onChange={(e) =>
										setCustomEndDate(e.target.value)
									}
									className="bg-transparent border border-[#DBD6AC]/30 rounded px-2 py-1 text-xs text-[#DBD6AC] outline-none focus:border-[#DBD6AC]"
								/>
							</div>
						</div>
					)}

					{/* Action Button */}
					<button
						onClick={handleExport}
						disabled={isLoading}
						className="relative overflow-hidden w-full py-2 flex items-center justify-center gap-2 bg-[#DBD6AC] text-[#2F4F4D] text-xs font-bold uppercase tracking-widest hover:bg-[#DBD6AC]/90 transition-colors mt-2 disabled:opacity-70 cursor-pointer disabled:cursor-default"
					>
						{isLoading && (
							<>
								<div className="absolute bottom-0 left-0 w-full h-1 bg-[#2F4F4D]/20">
									<div
										className="h-full bg-[#2F4F4D]"
										style={{
											width: "50%",
											animation:
												"indeterminate-slide 1.5s infinite ease-in-out",
										}}
									/>
								</div>
								<style>{`
                                    @keyframes indeterminate-slide {
                                        0% { transform: translateX(-100%); }
                                        100% { transform: translateX(200%); }
                                    }
                                `}</style>
							</>
						)}
						<span className="relative z-10 flex items-center gap-2">
							{isLoading ? <>Exporting...</> : "Export"}
						</span>
					</button>
				</div>
			)}
		</div>
	);
};
