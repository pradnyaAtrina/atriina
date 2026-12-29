import type { Metadata } from "next";
import Home from "@/components/home/Home";
export const metadata: Metadata = { title: "Atrina", description: "Atrina is an AI-native company that helps enterprises implement AI the right way: one shared foundation that every department can use." };
export default function Page() { return <Home />; }
