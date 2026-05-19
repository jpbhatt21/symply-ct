function Button({ children, onClick, style, className, disabled, id }: { children: React.ReactNode; onClick: any; style?: React.CSSProperties; className?: string; disabled?: boolean; id?: string }) {
	return (
		<button onClick={onClick} id={id} className={"symply-btn p-[8.1px] rounded-[8.1px] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center "+className} style={{...{
            transition:"all 0.3s ease-in-out !important"
        },...style}} disabled={disabled}>
			{children}
		</button>
	);
}

export default Button;
