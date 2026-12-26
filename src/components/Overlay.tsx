interface OverlayProps {
    children: React.ReactNode
    getAction: (overlay: React.MouseEvent<HTMLDivElement>) => void
}

const Overlay = ({ children, getAction }: OverlayProps) => {

    return (
        <div className="fixed w-full h-full bg-gray-900/80 top-0 left-0 z-10 p-4 flex justify-center items-center" onClick={getAction}>{children}</div>
    )
}

export default Overlay