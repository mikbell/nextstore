"use client";

import * as React from "react";
import { Moon, Sun, Laptop } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ModeToggle = () => {
	const { theme, setTheme } = useTheme();

	const themes = [
		{ value: "light", label: "Chiaro", icon: <Sun className="h-4 w-4" /> },
		{ value: "dark", label: "Scuro", icon: <Moon className="h-4 w-4" /> },
		{ value: "system", label: "Sistema", icon: <Laptop className="h-4 w-4" /> },
	];

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="outline"
					size="icon"
					aria-label="Cambia tema"
					className="relative">
					{/* Animazione dell'icona */}
					<AnimatePresence mode="wait" initial={false}>
						{theme === "dark" ? (
							<motion.div
								key="moon"
								initial={{ opacity: 0, rotate: 90, scale: 0 }}
								animate={{ opacity: 1, rotate: 0, scale: 1 }}
								exit={{ opacity: 0, rotate: -90, scale: 0 }}
								transition={{ duration: 0.2 }}>
								<Moon className="h-5 w-5" />
							</motion.div>
						) : (
							<motion.div
								key="sun"
								initial={{ opacity: 0, rotate: -90, scale: 0 }}
								animate={{ opacity: 1, rotate: 0, scale: 1 }}
								exit={{ opacity: 0, rotate: 90, scale: 0 }}
								transition={{ duration: 0.2 }}>
								<Sun className="h-5 w-5" />
							</motion.div>
						)}
					</AnimatePresence>
					<span className="sr-only">Toggle theme</span>
				</Button>
			</DropdownMenuTrigger>

			<DropdownMenuContent align="end">
				{themes.map((t) => (
					<DropdownMenuItem
						key={t.value}
						onClick={() => setTheme(t.value)}
						className={`flex items-center gap-2 ${
							theme === t.value ? "bg-accent text-accent-foreground" : ""
						}`}>
						{t.icon}
						{t.label}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
};

export default ModeToggle;
