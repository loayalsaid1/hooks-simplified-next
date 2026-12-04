import "./demo.css";
import MainHooksComponent from "@/components/MainHooksComponent";
import Providers from "@/components/Providers";

export default function Home() {
	return (
		<Providers>
			<div className="flex min-h-screen items-center justify-center bg-night text-center text-white font-app [font-size:calc(10px+2vmin)] [scrollbar-width:thin] [scrollbar-color:hsl(220,13%,75%)_hsl(220,13%,18%)]">
				<MainHooksComponent />
			</div>
		</Providers>
	);
}
