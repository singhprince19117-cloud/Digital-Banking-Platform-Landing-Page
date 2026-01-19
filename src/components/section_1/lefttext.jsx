import 'remixicon/fonts/remixicon.css'
import Text from "./herotext"
import Arrow from './arrow'

export default function Leftcontent() {
    return(
        <div className="h-full w-1/4 flex flex-col justify-between">
            <Text/>
            <Arrow/>
        </div>
    )
}