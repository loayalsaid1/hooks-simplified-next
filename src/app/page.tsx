import "./app.css";
import MainHooksComponent from "@/components/MainHooksComponent";
import Providers from "@/components/Providers";

export default function Home() {
	return (
		<Providers>
			<div className="App">
				<MainHooksComponent />
			</div>
		</Providers>
	);
}
