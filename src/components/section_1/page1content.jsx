import Leftcontent from "./lefttext";
import Rightcontent from "./rightcontent";

export default function Page1Content() {
    return (
        <>
            <div className="py-4 h-[85vh] px-16 flex items-center justify-between">
                <Leftcontent />
                <Rightcontent />
            </div>
        </>
    )
}