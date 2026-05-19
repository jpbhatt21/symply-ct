import { useState } from "react";
import { spotifyHost, ytHost, ytURL } from "./utils";
import Button from "./components/Button";
import Page from "./components/Page";
import YT from "./YT";
import Unknown from "./Unkown";
const steps = ["Navigating to Library", "Filter by Playlists", "New Playlist", "Configuring Playlist", "Creating Playlist"];
const trackSteps = ["Search for Track", "Filter by Songs", "Match Track", "Open Context Menu", "Add to Playlist"];
function importConfig() {}
function App() {
	const [count, setCount] = useState(0);
	const [tab, setTab] = useState("ytm");
	const [songs, setSongs] = useState([]);
	const [failedSteps, setFailedSteps] = useState({});
	const [failedTracks, setFailedTracks] = useState(new Set([]));
	const [globalSteps, setGlobalSteps] = useState(0);
	const [page, setPage] = useState("");
	if (count === 0) {
		setCount(1);
	}
	const headerVisible = tab !== "set" || songs.length || globalSteps;
	return (
		<>
			<div
				className="fixed flex flex-col rounded-bl-[9px] top-0 right-0 w-[480.1px] h-[640.1px] backdrop-blur-[10px] pointer-events-auto text-background text-[14px]"
				style={{
					borderBottom: `1px solid var(--border)`,
					borderLeft: `1px solid var(--border)`,
					background: "linear-gradient(180deg, color-mix(in oklab, var(--card) 90%, transparent) 0%, color-mix(in oklab, var(--background) 80%, transparent) 20%, #000000cc 100%)",
				}}>
				<div className="text-accent/80 flex items-center z-100 justify-evenly w-full" style={{ paddingBlock: "8px", opacity: headerVisible ? 1 : 0, transitionDuration: "500ms", transitionProperty: "all" }}>
					<div
						className="dancing-script-semibold"
						style={{
							fontSize: "36px",
							lineHeight: "1.1112",
						}}>
						symply CT
					</div>
					<div
						style={{
							display: "flex",
							marginTop: "calc(1 * 2 * 4px)",
							marginBottom: "calc(-1 * 1 * 4px)",
							alignItems: "center",
							justifyContent: "center",
							scale: "calc(80/100)",
							gap: "calc(6 * 4px)",
						}}>
						<Button
							className="group text-muted bg-card"
							disabled={!!globalSteps}
							onClick={() => {
								setSongs([]);
								setFailedSteps({});
								setFailedTracks(new Set([]));
								setGlobalSteps(0);
							}}>
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-ban-icon lucide-ban">
								<circle cx="12" cy="12" r="10" />
								<path d="M4.929 4.929 19.07 19.071" />
							</svg>
							<label
								className="group-hover:opacity-100 opacity-0"
								style={{
									position: "absolute",
									left: "calc( -1 * 2 * 4px)",
									top: "calc( 1 * 2 * 4px)",
									transform: "translateX(-100%)",
									transitionDuration: "200ms",
									pointerEvents: "none",
									height: "calc(0 * 4px)",
								}}>
								Clear
							</label>
						</Button>
						<Button
							onClick={() => {
								setGlobalSteps((prev) => prev || 1);
							}}
							className="group"
							style={{
								backgroundColor: "#8b85a1",
								padding: "calc(2 * 4px)",
								marginTop: "calc(-1 * 5 * 4px)",
								color: "#0c0b0f",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								borderRadius: "8px",
								scale: "calc(120/100)",
							}}>
							<div className="flex w-[24px] gap-[8px] h-[24px] flex-col items-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									style={{
										minWidth: "100%",
										minHeight: "100%",
										transitionDuration: "500ms",
										transitionProperty: "all",
										marginTop: globalSteps ? "-32px" : "0",
										filter: globalSteps ? "blur(4px)" : "none",
									}}
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									className="lucide lucide-play-icon lucide-play">
									<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
								</svg>
								<svg
									style={{
										minWidth: "100%",
										minHeight: "100%",
										transitionDuration: "500ms",
										transitionProperty: "all",
										filter: !globalSteps ? "blur(4px)" : "none",
									}}
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									className="lucide lucide-pause-icon lucide-pause">
									<rect x="14" y="3" width="5" height="18" rx="1" />
									<rect x="5" y="3" width="5" height="18" rx="1" />
								</svg>
							</div>
							<label
								className="group-hover:opacity-100 opacity-0 dancing-script-medium "
								style={{
									position: "absolute",
									bottom: "calc( 1 * 0 * 4px)",
									fontSize: "20px",
									lineHeight: "1.4",
									marginBottom: "calc(-1 * 3 * 4px)",
									transform: "translateY(100%)",
									color: "#cac1ec",
									transitionDuration: "200ms",
									pointerEvents: "none",
								}}>
								Start
							</label>
						</Button>
						<Button
							className="group"
							id="export-button"
							disabled={!!globalSteps}
							onClick={(e: any) => {
								e.currentTarget.classList.remove("sdwflash");
								if (page == spotifyHost && songs.length) {
									const json = {
										songs,
										timestamp: Date.now(),
										ver: 1,
									};
									const blob = new Blob([JSON.stringify(json)], { type: "application/json" });
									const url = URL.createObjectURL(blob);
									const a = document.createElement("a");
									a.href = url;
									a.download = `symply-ct-${Date.now()}.json`;
									a.click();
									URL.revokeObjectURL(url);
								} else if (page == ytHost) {
									// importConfig();
								}
							}}
							style={{
								color: "rgba(139, 133, 161, 0.75)",
								backgroundColor: "#211f24",
								padding: "calc(2 * 4px)",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								borderRadius: "8px",
								scale: "calc(100/100)",
							}}>
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-import-icon lucide-import">
								<path d="M12 3v12" />
								<path d="m8 11 4 4 4-4" />
								<path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
							</svg>
							<label
								className="group-hover:opacity-100 opacity-0"
								style={{
									position: "absolute",
									right: "calc( -1 * 2 * 4px)",
									top: "calc( 1 * 2 * 4px)",
									transform: "translateX(100%)",
									transitionDuration: "200ms",
									pointerEvents: "none",
									height: "calc(0 * 4px)",
								}}>
								{page == spotifyHost ? "Export" : "Import"}
							</label>
						</Button>
					</div>
				</div>
				<div className="h-full w-full flex">
					<Page
						style={{
							marginLeft: tab == "ytm" ? "0" : tab == "spty" ? "-100%" : "-200%",
							transitionDuration: "500ms",
							transitionProperty: "all",
						}}
						id="symply-ct-scroll-container">
						{page == ytHost ? <YT {...{ globalSteps, setGlobalSteps, failedTracks, steps, trackSteps, songs, importConfig ,tab }} /> : <Unknown routeTo={ytURL} />}
					</Page>
					<Page id="symply-ct-spty-scroll-container">spotify</Page>
					<Page id="symply-ct-set-scroll-container">settings</Page>
				</div>
				<div key="tabs" className="flex items-center justify-between gap-[8px] bg-background/90 backdrop-blur-3xl backdrop-brightness-20" style={{ width: "96%", minHeight: "64px", marginTop: "-64px", padding: "8px", borderTopLeftRadius: "8px", borderTopRightRadius: "8px", borderColor: "rgba(202, 193, 236, 0.4)" }}>
					{/* <button style={styles.controlButton} onClick={() => setGlobalSteps((prev) => Math.max(prev - 1, 0))}>
						-
					</button>
					<button style={styles.controlButton} onClick={() => setGlobalSteps((prev) => Math.min(prev + 1, 9999))}>
						+
					</button> */}
					<Button
						key="ytm"
						onClick={() => setTab("ytm")}
						className="w-1/3 text-white hover:bg-destructive hover:text-background h-full flex font-bold items-center justify-center gap-[8px] rounded-[10px]"
						style={{
							background: tab == "ytm" ? "var(--destructive)" : "",
							transitionDuration: "500ms",
							transitionProperty: "all",
							color: tab == "ytm" ? "var(--background)" : "",
							filter: tab == "ytm" ? "drop-shadow(0 0 8px var(--destructive)) brightness(100%)" : "drop-shadow(0 0 0px var(--destructive)) brightness(70%)",
						}}>
						<div
							className="outline outline-[#ff0033] text-white p-[5px] rounded-full"
							style={{
								background: "#fd2b2b",
								padding: "5px",
							}}>
							<svg xmlns="http://www.w3.org/2000/svg" className="h-[16px] w-[16px]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<circle cx="8" cy="18" r="4" />
								<path d="M12 18V2l7 4" />
							</svg>
						</div>
						YT Music
					</Button>
					<Button
						key="spty"
						onClick={() => setTab("spty")}
						className="w-1/3 text-white hover:bg-success hover:text-background h-full flex font-bold items-center justify-center gap-[8px] rounded-[10px]"
						style={{
							background: tab == "spty" ? "var(--success)" : "",
							transitionDuration: "500ms",
							transitionProperty: "all",
							color: tab == "spty" ? "var(--background)" : "",

							filter: tab == "spty" ? "drop-shadow(0 0 8px var(--success)) brightness(100%)" : "drop-shadow(0 0 0px var(--success)) brightness(70%)",
						}}>
						<div
							style={{
								background: "#1ed660",
								padding: "5px",
							}}
							className="bg-[#1ed660] outline outline-[#3be479] text-black p-[5px] rotate-95 rounded-full">
							<svg xmlns="http://www.w3.org/2000/svg" className="h-[16px] w-[16px]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<path d="M2 10v3" />
								<path d="M6 6v11" />
								<path d="M10 3v18" />
								<path d="M14 8v7" />
								<path d="M18 5v13" />
								<path d="M22 10v3" />
							</svg>
						</div>
						Spotify
					</Button>
					<Button
						key="set"
						onClick={() => setTab("set")}
						className="w-1/3 text-white hover:bg-muted hover:text-background h-full flex font-bold items-center justify-center gap-[8px] rounded-[10px]"
						style={{
							background: tab == "set" ? "var(--accent)" : "",
							transitionDuration: "500ms",
							transitionProperty: "all",
							color: tab == "set" ? "var(--background)" : "",
							filter: tab == "set" ? "drop-shadow(0 0 8px var(--accent)) brightness(100%)" : "drop-shadow(0 0 0px var(--accent)) brightness(70%)",
						}}>
						<div
							style={{
								background: "var(--card)",
								padding: "5px",
							}}
							className="bg-card outline outline-muted text-accent p-[5px] rounded-[10px]">
							<svg xmlns="http://www.w3.org/2000/svg" className="h-[16px] w-[16px]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<path d="M10 5H3" />
								<path d="M12 19H3" />
								<path d="M14 3v4" />
								<path d="M16 17v4" />
								<path d="M21 12h-9" />
								<path d="M21 19h-5" />
								<path d="M21 5h-7" />
								<path d="M8 10v4" />
								<path d="M8 12H3" />
							</svg>
						</div>
						Settings
					</Button>
				</div>
			</div>
		</>
	);
}

export default App;
