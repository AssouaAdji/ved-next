export function LoadingSpinner() {
	return (
		<div className="flex items-center justify-center p-8">
			<div className="relative">
				<div className="w-12 h-12 border-4 border-muted rounded-full"></div>
				<div className="absolute top-0 left-0 w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
				<div className="absolute inset-0 flex items-center justify-center">
					<span className="text-primary font-serif font-bold text-sm">VED</span>
				</div>
			</div>
		</div>
	);
}
