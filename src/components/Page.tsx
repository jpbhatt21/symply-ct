function Page({ children, id, style }: { children: React.ReactNode; id?: string; style?: React.CSSProperties }) {
	return (
		<div
			id={id}
			style={{
				...{ minWidth: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden", overflowY: "auto", paddingBottom: "64px" },
				...style,
			}}>
			{children}
		</div>
	);
}

export default Page;
