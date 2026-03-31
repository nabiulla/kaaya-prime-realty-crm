"use client";

import * as Select from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";

interface CustomSelectProps {
	label?: string;
	value?: string;
	onChange: (value: string) => void;
	options: string[];
	placeholder?: string;
}

const CustomSelect = ({
	label,
	value,
	onChange,
	options,
	placeholder = "Select option",
}: CustomSelectProps) => {
	return (
		<div className="space-y-2">
			{label && (
				<label className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#DBD6AC]/40">
					{label}
				</label>
			)}

			<Select.Root value={value} onValueChange={onChange}>
				<Select.Trigger
					className="w-full bg-transparent border-b border-[#DBD6AC]/20 py-2 
					text-[#DBD6AC] outline-none focus:border-[#DBD6AC] 
					flex items-center justify-between text-sm font-bold 
					tracking-widest uppercase group transition-colors cursor-pointer"
				>
					<Select.Value
						placeholder={
							<span className="text-[#DBD6AC]/40">
								{placeholder}
							</span>
						}
					/>
					<Select.Icon>
						<ChevronDown
							size={14}
							className="text-[#DBD6AC]/40 group-hover:text-[#DBD6AC] transition-colors"
						/>
					</Select.Icon>
				</Select.Trigger>

				<Select.Portal>
					<Select.Content
						className="overflow-hidden bg-[#2F4F4D] border border-[#DBD6AC]/30 shadow-2xl z-[110]"
						position="popper"
						sideOffset={5}
					>
						<Select.Viewport className="p-2">
							{options.map((option) => (
								<Select.Item
									key={option}
									value={option}
									className="relative flex items-center px-8 py-2 text-[11px] 
									font-bold tracking-[0.2em] text-[#DBD6AC]/70 uppercase 
									outline-none cursor-pointer hover:bg-[#DBD6AC]/10 
									focus:bg-[#DBD6AC]/10 focus:text-[#DBD6AC] transition-colors"
								>
									<Select.ItemText>{option}</Select.ItemText>

									<Select.ItemIndicator className="absolute left-2 inline-flex items-center">
										<Check size={12} />
									</Select.ItemIndicator>
								</Select.Item>
							))}
						</Select.Viewport>
					</Select.Content>
				</Select.Portal>
			</Select.Root>
		</div>
	);
};

export default CustomSelect;
