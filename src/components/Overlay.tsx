
interface OverlayProps {
    children: React.ReactNode
}

const Overlay = ({ children }: OverlayProps) => {
    return (
        <div className="fixed w-full h-full bg-gray-900/90 top-0 left-0 z-10 p-4">{children}</div>
    )
}

export default Overlay